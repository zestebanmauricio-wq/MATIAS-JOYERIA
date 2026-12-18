/* ============================================================
   MATÍAS JOYERÍA — CONFIGURACIÓN Y CATÁLOGO
   ------------------------------------------------------------
   Para AGREGAR un producto copia un bloque { ... } dentro de
   PRODUCTOS (¡ojo con la coma al final!) y cambia los datos.
   Para BORRAR, elimina el bloque completo.

   Campos:
     codigo     : referencia interna (sale en el mensaje de WhatsApp)
     nombre     : nombre visible de la pieza
     categoria  : "Balines lisos" | "Balines diamantados" | "Con dije"
                  (las categorías de los filtros se crean solas)
     precio     : número SIN puntos ni símbolo (ej: 90000).
                  Si lo dejas en null se muestra "Precio por WhatsApp".
     descripcion: una línea corta y bonita
     historia   : significado de la pieza / del dije
     ocasion    : para quién o en qué ocasiones queda ideal
     etiqueta   : opcional — "Más vendida", "Nuevo", "Para regalar"...
     fotos      : una o varias rutas dentro de
                  assets/img/productos/<carpeta-del-producto>/
                  (01.jpg, 02.jpg, 03.jpg...). Con una sola foto se
                  muestra sola; con varias salen miniaturas.
   ============================================================ */

const CONFIG = {
  marca: "Matías Joyería",
  whatsapp: "573126391377",
  moneda: "COP",
  mensajeProducto: (p) =>
    `Hola ${CONFIG.marca} ✨ Quiero la *${p.nombre}* (Ref. ${p.codigo})` +
    `${p.precio ? " — " + formatearPrecio(p.precio) : ""}. ¿Está disponible?`,
  mensajeGeneral: "Hola Matías Joyería ✨ Quiero información sobre sus manillas y dijes de oro laminado 18k.",
};

const PRODUCTOS = [
  /* ============ BALINES LISOS ============ */
  {
    codigo: "MJ-01",
    nombre: "Manilla balines lisos · hilo negro",
    categoria: "Balines lisos",
    precio: 80000,
    descripcion: "Balines redondos pulidos como espejos, tejidos sobre hilo negro con cierre ajustable.",
    historia:
      "El balín liso es el clásico de la joyería en oro: una esfera perfecta que refleja la luz como un espejo. Es la pieza más versátil del catálogo, porque el negro del hilo hace que el dorado resalte sin pedir atención.",
    ocasion:
      "Para todos los días: trabajo, universidad, reuniones o salidas. Queda impecable con reloj dorado, con tenis o con look formal, y también es un excelente regalo para hombres y mujeres.",
    etiqueta: "Más vendida",
    fotos: ["assets/img/productos/balines-lisos-negro/01.jpg"],
  },
  {
    codigo: "MJ-02",
    nombre: "Manilla balines lisos · hilo rojo",
    categoria: "Balines lisos",
    precio: 80000,
    descripcion: "Trece balines lisos de oro laminado 18k sobre hilo rojo tejido a mano.",
    historia:
      "Trece balines que se leen como un solo destello dorado. El rojo es un color con historia: se usa desde hace siglos como amuleto de buena suerte y protección, y en joyería aporta energía y calidez al dorado.",
    ocasion:
      "Ideal para regalar a la pareja, a la mamá o a la mejor amiga; para aniversarios, San Valentín o cuando quieres un detalle con intención. También se luce sola con ropa blanca o negra.",
    etiqueta: "",
    fotos: ["assets/img/productos/balines-lisos-rojo/01.jpg"],
  },
  {
    codigo: "MJ-03",
    nombre: "Manilla balines lisos · hilo arena",
    categoria: "Balines lisos",
    precio: 80000,
    descripcion: "Balines lisos sobre hilo arena tejido. Un tono neutro que se mezcla con todo.",
    historia:
      "El tono arena nació para acompañar sin competir: se camufla con la piel y deja que el oro sea el único protagonista. Es el estilo más 'clean' del catálogo.",
    ocasion:
      "Perfecta para playa, piscina, vacaciones y looks claros. Queda muy bien en manos bronceadas y con ropa beige, blanca o jeans.",
    etiqueta: "",
    fotos: ["assets/img/productos/balines-lisos-arena/01.jpg"],
  },
  {
    codigo: "MJ-04",
    nombre: "Manilla balines finos espaciados · hilo rojo",
    categoria: "Balines lisos",
    precio: 80000,
    descripcion: "Balines pequeños intercalados en segmentos del tejido. Delicada, liviana y muy cómoda.",
    historia:
      "Menos balines y más tejido: un diseño minimalista que juega con los espacios. Es la manilla que menos estorba y la que mejor se lleva puesta todo el día.",
    ocasion:
      "Para muñecas delgadas o para quien prefiere joyería discreta. Ideal para el diario, para combinar en capas con otras manillas y como primer regalo.",
    etiqueta: "",
    fotos: ["assets/img/productos/balines-lisos-espaciados-rojo/01.jpg"],
  },

  /* ============ BALINES DIAMANTADOS ============ */
  {
    codigo: "MJ-05",
    nombre: "Manilla balines diamantados · hilo negro",
    categoria: "Balines diamantados",
    precio: 90000,
    descripcion: "Balines con corte facetado que multiplican el brillo, tejidos en fila sobre hilo negro.",
    historia:
      "El balín diamantado lleva cortes en su superficie, igual que una piedra preciosa: cada faceta devuelve la luz en un ángulo distinto y el resultado es un brillo mucho más intenso que el del balín liso.",
    ocasion:
      "La pieza para la noche: eventos, comidas, celebraciones y salidas. Con hilo negro se vuelve elegante y sobria; si buscas que te pregunten por la manilla, es esta.",
    etiqueta: "Brillo premium",
    fotos: ["assets/img/productos/balines-diamantados-negro/01.jpg"],
  },
  {
    codigo: "MJ-06",
    nombre: "Manilla balines diamantados · hilo rojo",
    categoria: "Balines diamantados",
    precio: 90000,
    descripcion: "Balines diamantados en fila continua sobre hilo rojo. El dorado más brillante con el color más vibrante.",
    historia:
      "La fila de balines facetados aviva el rojo y el rojo hace que el oro se vea más cálido. Es la combinación más llamativa del catálogo y una de las favoritas para regalar.",
    ocasion:
      "Para aniversarios, San Valentín, cumpleaños o simplemente para regalarte algo distinto. Ideal con ropa negra o blanca, donde el color y el brillo contrastan.",
    etiqueta: "Para regalar",
    fotos: ["assets/img/productos/balines-diamantados-rojo/01.jpg"],
  },
  {
    codigo: "MJ-07",
    nombre: "Manilla balines diamantados · hilo arena",
    categoria: "Balines diamantados",
    precio: 90000,
    descripcion: "Balines diamantados sobre hilo arena: el mismo brillo, en un tono suave y luminoso.",
    historia:
      "El hilo arena y el balín facetado se parecen al oro y la piel: es la versión más luminosa y menos contrastada del diseño diamantado.",
    ocasion:
      "Para el día, para viajes y para ocasiones donde quieres brillo sin exagerar. Combina con looks en tonos tierra, blancos y dorados.",
    etiqueta: "",
    fotos: ["assets/img/productos/balines-diamantados-arena/01.jpg"],
  },

  /* ============ CON DIJE ============ */
  {
    codigo: "MJ-08",
    nombre: "Manilla dije de dólar",
    categoria: "Con dije",
    precio: 188000,
    descripcion: "Dije de billete de dólar en oro laminado 18k, con balines y separadores negros.",
    historia:
      "El billete de dólar es, desde hace décadas, el símbolo universal de la abundancia y de los buenos negocios. En Colombia se regala para 'atraer la plata' y desear prosperidad a quien lo lleva: es un amuleto de mentalidad abundante, no de suerte.",
    ocasion:
      "El regalo para quien emprende, abre negocio, se gradúa, cambia de empleo o empieza el año. También para personas que manejan ventas o dinero y quieren llevar un recordatorio de sus metas.",
    etiqueta: "Nuevo",
    fotos: ["assets/img/productos/dije-dolar/01.jpg"],
  },
  {
    codigo: "MJ-09",
    nombre: "Manilla dije San Benito",
    categoria: "Con dije",
    precio: 150000,
    descripcion: "Medalla de San Benito en oro laminado 18k, con balines a los lados sobre hilo rojo.",
    historia:
      "La medalla de San Benito es uno de los signos religiosos más antiguos de la Iglesia: lleva una cruz y las letras de la oración latina Vade Retro Satana ('apártate, Satanás'). Durante siglos los católicos la usan para pedir protección frente al mal, la tentación y los peligros del camino.",
    ocasion:
      "Para quien viaja, para un hijo que sale de casa, para la mamá o la abuela, o para ti si quieres llevar un recordatorio de fe y protección. Es uno de los regalos más pedidos en Colombia para bautizos, cumpleaños y despedidas.",
    etiqueta: "Más pedido",
    fotos: ["assets/img/productos/dije-san-benito/01.jpg"],
  },
  {
    codigo: "MJ-10",
    nombre: "Manilla dije equino",
    categoria: "Con dije",
    precio: 115000,
    descripcion: "Medalla con relieve de caballo en oro laminado 18k, sobre hilo negro con balines.",
    historia:
      "El caballo es símbolo de fuerza, libertad, lealtad y triunfo: es el compañero que lleva al jinete hasta la meta. En Colombia está ligado a la cultura de las fincas, la hípica y el orgullo de la tierra.",
    ocasion:
      "Para jinetes, aficionados al caballo y a los negocios, y para quien necesita fortaleza y confianza para empezar algo. Un regalo con mucha personalidad, ideal para papá, hermano, novio o un amigo que lleva el campo en el corazón.",
    etiqueta: "",
    fotos: ["assets/img/productos/dije-equino/01.jpg"],
  },
  {
    codigo: "MJ-11",
    nombre: "Manilla dije clover verde",
    categoria: "Con dije",
    precio: 110000,
    descripcion: "Trébol de cuatro hojas en oro laminado 18k con piedra verde, sobre hilo arena.",
    historia:
      "El trébol de cuatro hojas es el amuleto de la buena suerte por excelencia: cada hoja representa una cosa distinta — fe, esperanza, amor y suerte. En verde, el tono de la naturaleza, se le atribuye además la energía de la renovación y el crecimiento.",
    ocasion:
      "Ideal para exámenes, entrevistas, proyectos nuevos o simplemente para quien quiere un empujón de suerte. Es el detalle favorito para regalar a amigas, hijas y compañeras.",
    etiqueta: "",
    fotos: ["assets/img/productos/dije-clover-verde/01.jpg"],
  },
  {
    codigo: "MJ-12",
    nombre: "Manilla dije clover rojo",
    categoria: "Con dije",
    precio: 110000,
    descripcion: "Trébol de cuatro hojas en oro laminado 18k con piedra roja, sobre hilo rojo tejido.",
    historia:
      "El mismo trébol de la suerte (fe, esperanza, amor y suerte) en versión roja: el color de la pasión y la energía. La piedra roja sobre el tejido rojo crea un conjunto lleno de vida y muy llamativo.",
    ocasion:
      "El regalo romántico perfecto: pareja, San Valentín, aniversario o 'solo porque sí'. También para quien quiere protegerse la suerte con un toque de color.",
    etiqueta: "Para regalar",
    fotos: ["assets/img/productos/dije-clover-rojo/01.jpg"],
  },
  {
    codigo: "MJ-13",
    nombre: "Manilla dije clover verde · hilo dorado",
    categoria: "Con dije",
    precio: null,
    descripcion: "Trébol de cuatro hojas con piedra verde sobre tejido dorado, con hilo dorado ajustable.",
    historia:
      "El trébol de cuatro hojas es el amuleto de la buena suerte por excelencia: cada hoja representa fe, esperanza, amor y suerte. Aquí el tejido y el hilo también son dorados, así que la pieza se ve como una joya completa de un solo tono.",
    ocasion:
      "Ideal para exámenes, entrevistas, proyectos nuevos o para quien quiere un empujón de suerte sin dejar el dorado. Regalo favorito para amigas, hijas y compañeras.",
    etiqueta: "Nuevo",
    fotos: ["assets/img/productos/dije-clover-verde-dorado/01.jpg"],
  },
  {
    codigo: "MJ-14",
    nombre: "Manilla dije de cruz · hilo rojo",
    categoria: "Con dije",
    precio: null,
    descripcion: "Dije de cruz en oro laminado 18k con balines a los lados, tejido sobre hilo rojo.",
    historia:
      "La cruz es el símbolo de fe más conocido: representa protección, bendición y la confianza de que no se camina solo. En oro laminado 18k sobre hilo rojo, se lleva como un recordatorio diario de fe y resguardo.",
    ocasion:
      "Regalo tradicional para bautizos, primeras comuniones, confirmaciones y cumpleaños. También para quien viaja o empieza una etapa y quiere llevar su fe puesta.",
    etiqueta: "",
    fotos: ["assets/img/productos/dije-cruz-rojo/01.jpg", "assets/img/productos/dije-cruz-rojo/02.jpg"],
  },
  {
    codigo: "MJ-15",
    nombre: "Manilla dije de cruz · hilo negro",
    categoria: "Con dije",
    precio: null,
    descripcion: "Dije de cruz en oro laminado 18k con balines dorados, tejido sobre hilo negro.",
    historia:
      "La misma cruz de fe y protección, ahora sobre hilo negro: un contraste sobrio que la vuelve elegante y fácil de combinar con cualquier estilo.",
    ocasion:
      "Para el diario, para el trabajo o como regalo para hombres y mujeres que prefieren algo discreto. Ideal también para bautizos, confirmaciones y primeras comuniones.",
    etiqueta: "",
    fotos: ["assets/img/productos/dije-cruz-negro/01.jpg"],
  },
];
