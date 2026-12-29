/* ============================================================
   MIS DATOS
   Este es el único archivo que hay que editar para cambiar el
   contenido de la página.

   CÓMO AGREGAR UN PROYECTO
   1. Copia un bloque { ... }, de la llave que abre a la que
      cierra, con su coma final.
   2. Pégalo dentro de "proyectos", en la posición que quieras:
      se muestran en el mismo orden.
   3. Cambia los textos.
   En computadora se ven en una matriz de 3 columnas. Con 5
   proyectos entran todos en la pantalla; con más, habrá que bajar.

   Campos obligatorios: titulo, queHace, herramientas (sus
   íconos se definen abajo, en ICONOS).
   Campos opcionales (si no los pones, no aparecen):
     avisos     contexto en una frase corta: de dónde salió, si fue
                grupal o si usa datos artificiales
     detalles   lo que aparece al hacer clic. Son pares
                ["Nombre", "Texto"]; para varios párrafos,
                ["Nombre", ["Párrafo 1", "Párrafo 2"]].
                Los proyectos de machine learning usan siempre:
                Contexto, Metodología, Datos, Preparación,
                Modelo y Resultado
     captura    imagen de la carpeta img/, ej. "img/etl.png"
     capturaAlt descripción de esa imagen
     enlaces    pares ["Ver código", "https://..."]
     figura     animación si no hay captura: "barras", "riesgo",
                "curva", "bosque", "tablas" o "modulos"
   ============================================================ */

// Ícono de cada herramienta (carpeta img/herramientas). Si una no está aquí,
// se muestra su nombre. Para agregar una: guarda su logo en .svg y añade su
// línea. Hay muchos a color en https://devicon.dev
// Si el logo es alargado, termina su nombre en "-ancho.svg" para que no se vea chico.
const ICONOS = {
  "Python": "python.svg",
  "pandas": "pandas.svg",
  "NumPy": "numpy.svg",
  "Matplotlib": "matplotlib.svg",
  "scikit-learn": "scikit-learn-ancho.svg",
  "Optuna": "optuna.svg",
  "Dash": "dash.svg",
  "Plotly": "plotly.svg",
  "Power BI": "power-bi.svg",
  "SQL Server": "sql-server.svg",
  "SQL": "sql.svg",
  "SAP S/4HANA": "sap-ancho.svg",
  "PostgreSQL": "postgresql.svg",
  "MySQL": "mysql.svg",
  "Excel": "excel.svg",
  "Angular": "angular.svg",
  "Spring Boot": "spring-boot.svg",
  "Git": "git.svg",
  "GitHub": "../redes/github.svg",
  "Trello": "trello.svg",
};

const DATOS = {
  // Cada texto es una línea del nombre en la portada
  nombre: ["Jose Fabrizio", "Castillo Mayorca"],

  portada: "Estudio Ingeniería de Sistemas de Información en la UPC y me enfoco en datos: los limpio, los guardo en bases SQL, entreno modelos y los llevo a reportes.",

  // [texto, dirección, ícono de la carpeta img/redes (opcional)]
  enlaces: [
    ["GitHub", "https://github.com/FrijolesConSeco", "github.svg"],
    ["LinkedIn", "https://www.linkedin.com/in/jose-fabrizio-castillo-mayorca-7695a7341", "linkedin.svg"],
    ["Correo", "mailto:josecama031005@gmail.com", "correo.svg"],
  ],

  // Sección Herramientas: ["Grupo", [herramientas]]. Escribe cada nombre igual
  // que en los proyectos: así se enlaza sola con ellos.
  herramientas: [
    ["Python", ["Python", "pandas", "NumPy", "Matplotlib", "scikit-learn", "Optuna", "Dash", "Plotly"]],
    ["Bases de datos", ["SQL", "SQL Server", "PostgreSQL", "MySQL"]],
    ["BI y reportes", ["Power BI", "Excel"]],
    ["Desarrollo", ["Angular", "Spring Boot", "Git", "GitHub"]],
    ["Gestión", ["SAP S/4HANA", "Trello"]],
  ],

  // Sección Mi camino, del más antiguo al más reciente.
  // "grande: true" agranda el título; "textos" son párrafos cortos.
  camino: [
    {
      cuando: "Marzo de 2023",
      titulo: "Empiezo Ingeniería de Sistemas de Información",
      textos: [
        "En la Universidad Peruana de Ciencias Aplicadas (UPC).",
        "Cursos destacados: Business Predictive Analytics, Finanzas e Ingeniería Económica, Estadística Aplicada y Diseño de Base de Datos.",
      ],
    },
    {
      cuando: "Enero a marzo de 2026",
      titulo: "Vendedor en Movistar",
      textos: ["Con Salesland. Atendí y orienté a clientes según lo que necesitaban, y seguí metas e indicadores comerciales de venta."],
    },
    {
      cuando: "Diciembre de 2026",
      titulo: "Misión académica en Colombia",
      textos: ["Con la UPC, en la Universidad de los Andes, en Bogotá. Ahí hicimos el modelo de riesgo crediticio para créditos vehiculares."],
    },
    {
      cuando: "Con el 8.º ciclo culminado",
      titulo: "Décimo superior",
      grande: true,
      textos: ["Puesto 243 de 3622."],
    },
    {
      cuando: "Desde enero de 2027",
      titulo: "Practicante de Información Financiera",
      textos: ["En Alfin Banco."],
    },
  ],

  // Página certificados.html. "imagen" es el nombre del archivo en img/certificados,
  // sin extensión: hacen falta nombre.webp (grande) y nombre-mini.webp (640 px de ancho).
  // "nota" es opcional. Los 4 primeros forman la pila de la página principal.
  certificados: [
    {
      titulo: "Databases for Data Scientists",
      de: "University of Colorado Boulder",
      fecha: "noviembre de 2026",
      nota: "Especialización de 3 cursos",
      imagen: "bases-de-datos-para-cientificos",
      verificar: "https://coursera.org/verify/specialization/A5AL02VL3BJ9",
    },
    {
      titulo: "The Structured Query Language (SQL)",
      de: "University of Colorado Boulder",
      fecha: "noviembre de 2026",
      imagen: "sql",
      verificar: "https://coursera.org/verify/OGJ2BCDEZG0K",
    },
    {
      titulo: "Relational Database Design",
      de: "University of Colorado Boulder",
      fecha: "octubre de 2026",
      imagen: "diseno-bases-relacionales",
      verificar: "https://coursera.org/verify/I81FZ05NLST6",
    },
    {
      titulo: "Generative AI Essentials: From Fundamentals to Real-World Applications",
      de: "IBM",
      fecha: "abril de 2026",
      imagen: "ia-generativa",
      verificar: "https://coursera.org/verify/S8OOE7DVHAE9",
    },
    {
      titulo: "Prompt Engineering for Generative AI: Build Better AI Prompts",
      de: "IBM",
      fecha: "abril de 2026",
      imagen: "prompt-engineering",
      verificar: "https://coursera.org/verify/ZWZIW8ST11XT",
    },
    {
      titulo: "Automate Cybersecurity Tasks with Python",
      de: "Google",
      fecha: "abril de 2026",
      imagen: "automatizar-ciberseguridad-python",
      verificar: "https://coursera.org/verify/GNJEA195OUZK",
    },
    {
      titulo: "Tools of the Trade: Linux and SQL",
      de: "Google",
      fecha: "abril de 2026",
      imagen: "linux-y-sql",
      verificar: "https://coursera.org/verify/73XLINCX99OF",
    },
    {
      titulo: "Data Science Ethics",
      de: "University of Michigan",
      fecha: "junio de 2025",
      imagen: "etica-ciencia-de-datos",
      verificar: "https://coursera.org/verify/F77J1VDV5QYU",
    },
    {
      titulo: "Excel Skills for Business: Intermediate I",
      de: "Macquarie University",
      fecha: "junio de 2024",
      imagen: "excel-intermedio",
      verificar: "https://coursera.org/verify/FGLCBEC39E32",
    },
  ],

  // Certificados de idiomas: van aparte, al final de certificados.html. Mismos campos;
  // "medidas" es el ancho y alto de la imagen, si no es una hoja echada como las de Coursera.
  // Sin "verificar" no sale ese enlace. "idiomasTexto" sale en la página principal.
  idiomasTexto: "También tengo 2 de inglés, de Cambridge y de Idiomas PUCP.",
  idiomas: [
    {
      titulo: "Linguaskill: inglés C1",
      de: "Cambridge",
      fecha: "junio de 2026",
      imagen: "ingles-linguaskill",
      medidas: [1406, 1988],
    },
    {
      titulo: "Inglés avanzado",
      de: "Idiomas PUCP",
      fecha: "junio de 2024",
      imagen: "ingles-pucp",
      medidas: [1241, 1755],
    },
  ],

  // Página sobre-mi.html. "adelanto" son las tiras desordenadas de la página principal;
  // "listas" son pares ["Título", [líneas]].
  sobreMi: {
    adelanto: ["Ciencia de datos", "Automatización", "IA", "Gimnasio y deporte", "Videojuegos"],
    texto: [
      "Soy estudiante de Ingeniería de Sistemas de Información en la UPC, con el 8.º ciclo culminado y en el décimo superior. Me interesé por la ciencia de datos en el curso Business Predictive Analytics, y hoy lo que más me gusta es aplicarla, junto con la automatización, a información financiera y comercial.",
      "He hecho un ETL de ventas con reporte en Power BI, modelos de machine learning y bases de datos en SQL. También me gusta aprender por mi cuenta, sobre todo de inteligencia artificial.",
    ],
    listas: [
      ["Me interesa", ["Ciencia de datos y machine learning", "Automatización de procesos y reportes", "Análisis financiero y comercial", "Bases de datos e ingeniería de datos (procesos ETL)", "Inteligencia artificial, también aplicada a ciberseguridad"]],
      ["Estoy aprendiendo", ["Automatizaciones con Claude", "Linux (Ubuntu)", "Nube con AWS"]],
      ["En mi tiempo libre", ["Gimnasio y deporte", "Videojuegos", "Aprender conceptos avanzados por mi cuenta"]],
      ["Idiomas", ["Español nativo", "Inglés avanzado"]],
    ],
  },

  // Contacto, al final de sobre-mi.html. Los demás enlaces salen de "enlaces", arriba.
  contacto: { texto: "Estoy en Lima, Perú. Escríbeme por correo o por LinkedIn.", correo: "josecama031005@gmail.com" },

  proyectos: [
    {
      titulo: "ETL de ventas",
      queHace: "Extraigo archivos CSV de ventas, los limpio, los cargo en SQL Server y muestro las ventas en un dashboard de Power BI.",
      avisos: ["Usa datos artificiales, con errores puestos a propósito"],
      detalles: [
        ["Limpieza", "Duplicados, formatos de fecha y precio, textos inconsistentes y registros inválidos, que van a un archivo de rechazados con su motivo."],
        ["Carga", "Modelo estrella (hechos y dimensiones de fecha, cliente, producto y tienda), con staging, procedimiento almacenado con MERGE, carga incremental y log de cargas."],
        ["Validación", "Consultas con CTE, LAG y RANK."],
        ["Dashboard", "Medidas DAX de ventas, ticket promedio, variación contra el año anterior y acumulado anual."],
      ],
      herramientas: ["Python", "pandas", "SQL Server", "Power BI"],
      figura: "barras",
    },
    {
      titulo: "Modelo de riesgo crediticio para créditos vehiculares",
      queHace: "Predecimos la probabilidad de que un cliente no pague la primera cuota de su crédito vehicular, para priorizar qué solicitudes revisar.",
      avisos: ["Reto grupal en la Universidad de los Andes, Colombia"],
      detalles: [
        ["Contexto", "Reto «Inteligencia Empresarial en la Era de los Datos», en la misión académica de la UPC en la Universidad de los Andes (Bogotá, Colombia), diciembre de 2026."],
        ["Metodología", "CRISP-ML(Q)."],
        ["Datos", "233 mil créditos de agosto a octubre de 2018. 1 de cada 5 clientes no pagó su primera cuota."],
        ["Preparación", "Limpieza, análisis exploratorio e ingeniería de variables: 46 en total, incluida la tasa histórica de mora por sucursal y por proveedor."],
        ["Modelo", "Clasificación con Gradient Boosting, ajustado con Optuna. Entrenamos con agosto y septiembre, y probamos con octubre. Tuvo un ROC-AUC de 0,65."],
        ["Resultado", "Detecta 2 de cada 3 clientes que no pagan. Los créditos aprobados sin alerta tienen una mora de 16,1 %, frente al 23,5 % de la cartera sin modelo. Lo llevamos a un tablero interactivo en Dash."],
      ],
      herramientas: ["Python", "pandas", "Matplotlib", "scikit-learn", "Optuna", "Dash", "Plotly"],
      // TODO: enlace al código o al tablero (solo si el equipo y la fintech lo permiten)
      // enlaces: [["Ver código", "https://..."]],
      // TODO: captura del tablero. Mientras no haya, se usa la animación de "figura"
      // captura: "img/riesgo.png",
      // capturaAlt: "...",
      figura: "riesgo",
    },
    {
      titulo: "Modelo predictivo de satisfacción de pasajeros aéreos",
      queHace: "Predecimos si un pasajero queda satisfecho o neutral/insatisfecho con su vuelo, e identificamos qué servicios influyen más en su satisfacción.",
      avisos: ["Proyecto grupal del curso Business Predictive Analytics"],
      detalles: [
        ["Contexto", "Curso Business Predictive Analytics, de Ingeniería de Sistemas de Información en la UPC."],
        ["Metodología", "CRISP-DM."],
        ["Datos", "Dataset público de Kaggle con más de 129 000 registros: datos del pasajero (edad, tipo de cliente, tipo de viaje, clase), del vuelo (distancia, retrasos) y calificaciones de servicios a bordo y en tierra."],
        ["Preparación", "Análisis exploratorio, limpieza, tratamiento de valores faltantes y atípicos, codificación de variables categóricas e ingeniería de variables, en un pipeline reproducible de scikit-learn."],
        ["Modelo", "Clasificación con Random Forest y validación cruzada. La línea base tuvo un accuracy de 0,90."],
        ["Resultado", "Identificamos las variables con mayor impacto en la satisfacción y las presentamos como recomendaciones de negocio para la aerolínea."],
        // PENDIENTE: cuando tengas los datos, quita las // y completa el texto
        // ["Métricas finales", "..."],
        // ["Variables más importantes", "..."],
      ],
      herramientas: ["Python", "pandas", "NumPy", "Matplotlib", "scikit-learn"],
      // PENDIENTE: enlace al repositorio o notebook
      // enlaces: [["Ver código", "https://..."]],
      figura: "bosque",
    },
    {
      titulo: "Base de datos relacional",
      queHace: "Hice una base de datos desde cero, con modelo entidad-relación y normalización hasta 3FN.",
      detalles: [
        ["Incluye", [
          "Tablas con llaves y restricciones",
          "Consultas: JOINs, CTE y funciones de ventana",
          "Vistas y funciones",
          "Procedimientos almacenados con transacciones",
        ]],
      ],
      herramientas: ["SQL"],
      figura: "tablas",
    },
    {
      titulo: "SAP S/4HANA para Colchones Paraíso",
      queHace: "Configuré SAP S/4HANA para el caso de la empresa Colchones Paraíso.",
      detalles: [["Módulos", ["Ventas (SD)", "Materiales (MM)", "Finanzas (FI)", "Costos (CO)", "Producción (PP)"]]],
      herramientas: ["SAP S/4HANA"],
      figura: "modulos",
    },
  ],
};
