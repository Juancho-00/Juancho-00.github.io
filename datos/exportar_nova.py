"""Repite la simulación de Nova Components sin base de datos y exporta el inventario diario.

Usa el simulador del proyecto tal como está; aquí solo se arma el estado inicial desde los CSV.
Uso: python exportar_nova.py "<ruta>/nova-analytics-project"
"""
import csv
import json
import sys
from collections import defaultdict, deque
from datetime import date, timedelta
from pathlib import Path

import numpy as np

raiz = Path(sys.argv[1])
sys.path.insert(0, str(raiz / "python"))
import erp_simulator as erp  # noqa: E402

INICIO, FIN = date(2026, 1, 2), date(2026, 10, 3)


def leer(ruta):
    with open(raiz / "data" / ruta, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


materiales = {}
nombres = {}
for i, r in enumerate(leer("master/materials.csv"), 1):
    materiales[i] = erp.Material(i, int(r["plant_id"]), r["material_code"], r["product_family"],
                                 float(r["unit_price"]), float(r["safety_stock"]))
    nombres[i] = r["material_name"]
lineas = {i: erp.ProductionLine(i, int(r["plant_id"]), r["product_family"], float(r["daily_capacity"]))
          for i, r in enumerate(leer("master/production_lines.csv"), 1)}
clientes = [erp.Customer(i, r["customer_name"], *erp.segment_for(r["customer_name"]))
            for i, r in enumerate(leer("master/customers.csv"), 1)]
stock = {int(r["material_id"]): float(r["quantity"]) for r in leer("initial/initial_inventory.csv")}

# Igual que sql/04_simulator/02_reset_transactional_data.sql: los históricos arrancan sin entregar
pedidos = {}
for i, r in enumerate(leer("historical/historical_sales_orders.csv"), 1):
    pedidos[i] = erp.SalesOrder(i, r["order_number"], int(r["customer_id"]), int(r["plant_id"]),
                                date.fromisoformat(r["order_date"]),
                                date.fromisoformat(r["requested_delivery_date"]), "CREATED", [], False)
renglones = leer("historical/historical_sales_order_lines.csv")
for i, r in enumerate(renglones, 1):
    pedidos[int(r["sales_order_id"])].lines.append(erp.SalesLine(
        i, int(r["material_id"]), float(r["ordered_quantity"]), 0.0,
        float(r["unit_price"]), False))

marca = INICIO - timedelta(days=1)
desde = marca - timedelta(days=erp.DEMAND_WINDOW * 2)
habiles = [d for d in (desde + timedelta(days=i) for i in range(1, (marca - desde).days + 1))
           if erp.is_working_day(d)]
demanda = defaultdict(float)
for p in pedidos.values():
    for ln in p.lines:
        demanda[(ln.material_id, p.order_date)] += ln.ordered

estado = erp.State(
    materials=materiales, lines=lineas, customers=clientes, stock=stock,
    sales_orders=[p for p in pedidos.values() if p.status not in erp.SO_CLOSED],
    production_orders=[], next_sales_order_id=len(pedidos) + 1,
    next_sales_line_id=len(renglones) + 1, next_production_order_id=1, watermark=marca,
    demand_history={m: deque((demanda[(m, d)] for d in habiles), maxlen=erp.DEMAND_WINDOW) for m in materiales},
)

sim = erp.Simulator(estado, np.random.default_rng([42, INICIO.toordinal()]))
dias, serie, ordenes = [], {m: [] for m in materiales}, {m: [] for m in materiales}
d = INICIO
while d <= FIN:
    if erp.is_working_day(d):
        antes = len(estado.production_orders)
        sim.simulate_day(d)
        dias.append(d.isoformat())
        for m in materiales:
            serie[m].append(round(estado.stock[m]))
        for po in estado.production_orders[antes:]:
            ordenes[po.material_id].append([len(dias) - 1, round(po.planned)])
    d += timedelta(days=1)

erp.print_summary(sim, INICIO, FIN)
print("Inventario mínimo:", min(min(s) for s in serie.values()))
# Las cifras publicadas en el README deben salir iguales antes de exportar.
assert (sim.stats["sales_orders"], sim.stats["shipments"], sim.stats["late_shipments"]) == (1152, 2128, 126)
salida = {"dias": dias, "materiales": [
    {"codigo": m.code, "nombre": nombres[i], "planta": m.plant_id, "familia": m.family,
     "minimo": round(m.safety_stock), "stock": serie[i], "ordenes": ordenes[i]}
    for i, m in materiales.items()]}
destino = Path(__file__).parent.parent / "src/data/nova.json"
destino.write_text(json.dumps(salida, separators=(",", ":")))
print("Exportado", destino)
