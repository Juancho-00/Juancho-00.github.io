// Textos de las secciones. Cada cifra sale del CV o del README del proyecto.
export const servicios = [
  {
    titulo: 'Pipelines ETL y ELT',
    texto: 'Llevo los datos de ERP, tiendas en línea, API y archivos hasta una bodega. Las cargas son incrementales y se pueden repetir sin duplicar nada.',
    enlace: { texto: 'Rompe uno y mira cómo se recupera', destino: '#walmart' },
  },
  {
    titulo: 'Modelos de datos',
    texto: 'Diseño esquemas estrella que responden preguntas de negocio. Con historial SCD2, si un cliente o un producto cambia, la venta de ayer sigue contando lo que pasó ayer.',
    enlace: { texto: 'Ver Nova Analytics', destino: '#nova' },
  },
  {
    titulo: 'Calidad de datos',
    texto: 'Pruebas de llaves, integridad y cuadre antes de publicar. Si algo falla, el pipeline se detiene y nadie decide con una cifra a medias.',
    enlace: { texto: 'Ver las pruebas en Walmart', destino: '#walmart' },
  },
  {
    titulo: 'Tableros para decidir',
    texto: 'Ventas, presupuesto, rentabilidad y estado de resultados en Power BI, con medidas DAX que hablan el idioma de finanzas. También proyecciones de demanda con ARIMA y SARIMA.',
  },
  {
    titulo: 'Integración y automatización',
    texto: 'Pedidos que pasan de la tienda en línea al ERP y gastos que salen de un PDF hasta un tablero, sin que nadie los digite.',
    enlace: { texto: 'Ver los resultados', destino: '#resultados' },
  },
];

export const resultados = [
  {
    cifra: '4 h → 15 min',
    texto: 'Pasar los pedidos de VTEX al ERP HGI era un proceso manual de 4 horas. Lo automaticé y quedó en un máximo de 15 minutos.',
    lugar: 'Luisa Chimá S.A.S.',
    detalle: 'Integración VTEX y HGI',
  },
  {
    cifra: '5 minutos',
    texto: 'Es lo que tarda, más o menos, la carga de pedidos de Shopify en el ERP Siesa, con conciliación y pruebas automáticas en cada cambio.',
    lugar: 'Luisa Chimá S.A.S.',
    detalle: 'Integración Shopify y Siesa',
  },
  {
    cifra: '3 ERP, 1 lectura',
    texto: 'Junto al líder de datos construí la plataforma que reúne las ventas de HGI, Siesa y Alegra. Se actualiza dos veces al día y la usa gerencia.',
    lugar: 'Adverax S.A.S.',
    detalle: 'Plataforma de BI en BigQuery',
  },
];

export const recorrido = [
  { fecha: '2023', cargo: 'Auxiliar Administrativo', lugar: 'Luisa Chimá' },
  { fecha: '2024', cargo: 'Analista de Sistemas de Información', lugar: 'Luisa Chimá' },
  { fecha: 'Ene 2026', cargo: 'Coordinador de Sistemas de Información', lugar: 'Luisa Chimá' },
  { fecha: 'Nov 2026', cargo: 'Analista de Datos', lugar: 'Adverax' },
];

export const formacion = [
  { fecha: '2027', estado: 'En curso', titulo: 'Especialización en Finanzas', lugar: 'Instituto Tecnológico Metropolitano' },
  { fecha: '2027', estado: 'En curso', titulo: 'Bootcamp de Ciencia de Datos', lugar: 'TripleTen' },
  { fecha: '2027', estado: 'En curso', titulo: 'Bootcamp de Ingeniería de Datos y Cloud', lugar: 'Select Data' },
  { fecha: '2026', estado: 'Terminada', titulo: 'Ingeniería Financiera', lugar: 'Instituto Tecnológico Metropolitano' },
];

const github = 'https://github.com/Juancho-00/';
export const herramientas = [
  { tema: 'Lenguajes', titulo: 'Python, SQL y R', detalle: 'pandas, NumPy, SQLAlchemy y scikit-learn' },
  { tema: 'Pipelines', titulo: 'dbt, Airflow, Databricks y PySpark', detalle: 'Arquitectura medallion, SCD2 y pruebas de datos' },
  { tema: 'Nube', titulo: 'GCP, Azure y AWS', detalle: 'BigQuery, Azure SQL, Blob Storage, S3 e IAM' },
  { tema: 'Bases', titulo: 'PostgreSQL, SQL Server y MySQL', detalle: 'Consultas analíticas, modelado y cargas masivas' },
  { tema: 'Entrega', titulo: 'Docker, Git y GitHub Actions', detalle: 'Integraciones con API REST y GraphQL' },
  { tema: 'Análisis', titulo: 'Power BI y Streamlit', detalle: 'DAX, series de tiempo con ARIMA y SARIMA' },
];

const tripleten = github + 'tripleten-data-science/tree/main/';
const sprint = (n) => encodeURI(`${tripleten}Sprint ${n} - Proyecto ${n}`);
export const categorias = [
  { id: 'ingenieria', texto: 'Ingeniería de datos' },
  { id: 'analisis', texto: 'BI y análisis' },
  { id: 'ml', texto: 'Machine learning' },
];
export const proyectos = [
  { id: 'walmart', tipo: 'ingenieria', titulo: 'Walmart Lakehouse + ML', texto: 'Un pipeline diario que se detiene antes de guardar un dato malo y pronostica la demanda.', destino: github + 'walmart-lakehouse-ml' },
  { id: 'nova', tipo: 'ingenieria', titulo: 'Nova Analytics', texto: 'Una fábrica simulada día a día sobre Azure SQL.', destino: github + 'nova-analytics-project' },
  { id: 'warehouse', tipo: 'ingenieria', titulo: 'SQL Data Warehouse', texto: 'ERP y CRM unidos en un esquema estrella en SQL Server.', destino: github + 'sql-data-warehouse' },
  { id: 'zuber', tipo: 'analisis', titulo: 'Zuber', texto: 'Al aeropuerto en sábado: unos 7 minutos más en los dos sábados con lluvia de la muestra.', destino: sprint('08') },
  { id: 'vehicles', tipo: 'analisis', titulo: 'Vehicles Dashboard', texto: 'Kilometraje contra precio de autos usados, en una app abierta.', destino: sprint('07') },
  { id: 'derivados', tipo: 'analisis', titulo: 'Derivados sobre Nasdaq-100', texto: 'Riesgo y retorno de tres acciones. Trabajo en equipo con Jovan Saldarriaga y John Zapata.', destino: github + 'laboratorio-2-derivados' },
  { id: 'beta-bank', tipo: 'ml', titulo: 'Beta Bank', texto: 'Detecta al 67% de los clientes que se van.', destino: sprint('11') },
  { id: 'oilygiant', tipo: 'ml', titulo: 'OilyGiant', texto: 'La región con menos petróleo es la que más conviene perforar.', destino: sprint('12') },
  { id: 'megaline', tipo: 'ml', titulo: 'Megaline', texto: 'Recomienda el plan correcto a 82 de cada 100 clientes.', destino: sprint('10') },
];
