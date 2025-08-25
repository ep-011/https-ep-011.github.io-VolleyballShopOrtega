const productos = [
  {
    "id": 10,
    "nombreProducto": "Balón Mikasa V200W",
    "categoria": "Balones",
    "precio": 67000,
    "stock": 50,
    "descripcion": "Balón oficial de la FIVB, diseñado para máxima precisión, estabilidad y control. Posee una superficie aerodinámica de 18 paneles y tecnología anti-sudor garantiza un mejor agarre y durabilidad. Ideal para entrenamientos de alto nivel y competencias.",
    "images": ["./imgProductos/1-mikasa.jpg", "./imgProductos/2-mikasa.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Esteban B.", 
        "rating": 5, 
        "comentario": "Balones de muy buena calidad, siempre los mejores." 
      }
    ]
  },
  {
    "id": 11,
    "nombreProducto": "Balón Molten FLISTATEC",
    "categoria": "Balones",
    "precio": 52000,
    "stock": 50,
    "descripcion": "Balón de competencia oficial con tecnología FLISTATEC que mejora la estabilidad de vuelo y el control del balón. Su diseño innovador reduce la resistencia del aire y ofrece un agarre firme, ideal para jugadores que buscan precisión y consistencia en cada partido.",
    "images": ["./imgProductos/3-molten.jpg", "./imgProductos/4-molten.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Melissa M.", 
        "rating": 3, 
        "comentario": "Son calidad, pero las MIKASA siguen siendo superiores" 
      }
    ]
  },
  {
    "id": 20,
    "nombreProducto": "Tablero de Anotación",
    "categoria": "Marcadores",
    "precio": 20000,
    "stock": 9,
    "descripcion": "Ideal tanto para juegos como: ping pong, baloncesto, hockey, fútbol, béisbol, voleibol o cualquier deporte competitivo como marcador de puntuación. Fácil de usar; plegable y transportable. Dimensiones: 53 X 23 cm.",
    "images": ["./imgProductos/5-tablero.jpg", "./imgProductos/6-tablero.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Miguel G.", "rating": 5, "comentario": "Producto muy práctico, llegó en excelente estado" }
    ]
  },
  {
    "id": 21,
    "nombreProducto": "Red de Voleibol Mikasa VBN-1",
    "categoria": "Redes de vóley",
    "precio": 24000,
    "stock": 17,
    "descripcion": "Red de alta resistencia, diseñada para uso competitivo o recreativo. Fabricada con materiales duraderos que garantizan tensión uniforme, estabilidad y larga vida útil. Ideal para canchas indoor.",
    "images": ["./imgProductos/7-net.jpg", "./imgProductos/8-net.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Dayana C.", "rating": 5, "comentario": "Entrega super rápida, excelente servicio" }
    ]
  },
  {
    "id": 30,
    "nombreProducto": "Rodilleras Mizuno LR6",
    "categoria": "Protección",
    "precio": 12000,
    "stock": 12,
    "descripcion": "Diseñadas para voleibol de alto rendimiento, ofrecen protección avanzada con acolchado estratégico en zonas clave. Su diseño ligero y flexible brinda comodidad, libertad de movimiento y ajuste seguro en cada jugada.",
    "images": ["./imgProductos/9-rodilleras.jpg", "./imgProductos/10-rodilleras.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Sara P.", "rating": 5, "comentario": "Son extremadamente cómodas, las amo." },
      { "usuario": "Daniel O.", "rating": 5, "comentario": "La mejor inversión que he hecho." }
    ]
  },
  {
    "id": 31,
    "nombreProducto": "Mangas SportsTrail refrescantes unisex",
    "categoria": "Indumentaria y accesorios",
    "precio": 6500,
    "stock": 6,
    "descripcion": "Mangas deportivas ligeras y transpirables, con tecnología refrescante que mantiene la piel seca y fresca durante el entrenamiento. Ofrecen protección contra rayos UV, ajuste cómodo y son ideales para cualquier disciplina.",
    "images": ["./imgProductos/11-mangas.jpg", "./imgProductos/12-mangas.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Diana R.", "rating": 4, "comentario": "Muy cómodas, pero debería haber variedad de colores" }
    ]
  },
  {
    "id": 40,
    "nombreProducto": "Set de conos planos",
    "categoria": "Entrenamiento",
    "precio": 12500,
    "stock": 23,
    "descripcion": "Prácticos y resistentes, ideales para marcar zonas en entrenamientos de velocidad, agilidad y coordinación. Su diseño plano evita tropiezos y los hace seguros para todo tipo de práctica deportiva. Incluye múltiples piezas fáciles de transportar y almacenar. 10 unidades por set.",
    "images": ["./imgProductos/13-conos.jpg", "./imgProductos/14-conos.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Diego S.", "rating": 5, "comentario": "El mejor complemento para el trabajo físico, excelente producto, estimados, recomendado para todos" }
    ]
  },
  {
    "id": 41,
    "nombreProducto": "Set de obstáculos II Runic",
    "categoria": "Entrenamiento",
    "precio": 9900,
    "stock": 21,
    "descripcion": "Herramienta versátil para entrenamientos de agilidad, salto y coordinación. Fabricados en material resistente y ligero, con diseño estable y seguro para uso en interiores o exteriores. Perfectos para potenciar la velocidad de reacción y la técnica deportiva. 5 unidades por set.",
    "images": ["./imgProductos/15-obstaculos.jpg", "./imgProductos/16-obstaculos.jpg"],
    "tiempoEntrega": "5-7 días",
    "costoEnvio": 2000,
    "comentarios": [
      { "usuario": "Teacher Sergio", "rating": 3, "comentario": "Un poco caros a mi parecer, pero cumplen con lo que venden" }
    ]
  }
];

