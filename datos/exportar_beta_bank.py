"""Exporta los aciertos y errores del modelo de Beta Bank por umbral (conjunto de prueba).

Uso: python exportar_beta_bank.py "<ruta>/Sprint 11 - Proyecto 11"
"""
import json
import sys
from pathlib import Path

import numpy as np
import pandas as pd
from joblib import load
from sklearn.metrics import confusion_matrix, f1_score
from sklearn.model_selection import train_test_split

base = Path(sys.argv[1])
datos = pd.read_csv(base / "data/Churn.csv").drop(columns=["RowNumber", "CustomerId", "Surname"])
datos["Tenure"] = datos["Tenure"].fillna(datos["Tenure"].median())
datos = pd.get_dummies(datos, columns=["Geography", "Gender"], drop_first=True)
X, y = datos.drop(columns="Exited"), datos["Exited"]

_, X_temp, _, y_temp = train_test_split(X, y, test_size=0.4, random_state=42)
_, X_test, _, y_test = train_test_split(X_temp, y_temp, test_size=0.5, random_state=42)

numericas = ["CreditScore", "Age", "Tenure", "Balance", "EstimatedSalary", "NumOfProducts"]
modelo = load(base / "models/beta_bank_random_forest.joblib")
X_test = X_test.copy()
X_test[numericas] = load(base / "models/beta_bank_scaler.joblib").transform(X_test[numericas])
prob = modelo.predict_proba(X_test[list(modelo.feature_names_in_)])[:, 1]

# La cifra publicada en el proyecto debe salir igual antes de exportar.
assert round(f1_score(y_test, prob > 0.52), 4) == 0.6401

umbrales = []
for u in np.round(np.arange(0.10, 0.901, 0.02), 2):
    vn, fp, fn, vp = confusion_matrix(y_test, prob > u).ravel().tolist()
    umbrales.append({"u": float(u), "vp": vp, "fp": fp, "fn": fn, "vn": vn})

# Histograma de probabilidades por clase real, en 40 barras de 0.025
cortes = np.linspace(0, 1, 41)
salida = {
    "clientes": len(y_test),
    "elegido": 0.52,
    "umbrales": umbrales,
    "sequedan": np.histogram(prob[y_test == 0], cortes)[0].tolist(),
    "sevan": np.histogram(prob[y_test == 1], cortes)[0].tolist(),
}
destino = Path(__file__).parent.parent / "src/data/beta-bank.json"
destino.write_text(json.dumps(salida, separators=(",", ":")))
print("Exportado", destino)
