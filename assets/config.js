/* ================================================================
   CONFIGURACIÓN DEL SITIO — Coope San Gabriel
   Todo lo marcado con "PENDIENTE" debe confirmarse con la cooperativa.
   Cambiar aquí actualiza todas las páginas.
   ================================================================ */
window.CSG = {
  nombre: "Coope San Gabriel R.L.",
  nombreCorto: "Coope San Gabriel",
  fundacion: 1997,

  /* Logo oficial (assets/logo-csg-original.png es la versión grande) */
  logo: "assets/logo-csg.png",

  contacto: {
    whatsapp: "50661565903",          // WhatsApp oficial (confirmado 4 dic 2026)
    whatsappVisible: "6156-5903",
    telefono: "4001-2656",                 // Fijo, del sitio actual
    correo: "info@coopesangabriel.com",
    movil: "",                              // Vacío: el móvil oficial es el mismo WhatsApp
    direccion: "Zapote, San José: 150 m oeste del Registro Nacional, Centro Comercial Plaza del Castillo, 2.º piso, local 31",
    horario: "Lunes a viernes, 8 a.m. a 5 p.m.",
    oficina: "Centro Comercial Plaza del Castillo, 2.º piso, local 31, Zapote, San José",
    referencia: "150 m oeste del Registro Nacional",
    mapaUrl: "https://waze.com/ul/hd1u0rmgt2",          // Waze, del sitio actual
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Plaza+del+Castillo+Zapote+San+Jos%C3%A9"
  },

  /* Medición: pegar aquí los IDs cuando existan las cuentas.
     Vacío = no se carga nada. */
  medicion: {
    ga4: "G-KD1DPVG3B6",   // GA4: cuenta «Coope San Gabriel», propiedad coopesangabriel.com (8 dic 2026)
    metaPixel: "1690217706163089",   // Píxel «Sitio web Coope San Gabriel», negocio 1430398130403315 (8 dic 2026)
    tiktokPixel: ""   // PENDIENTE: ID del píxel de TikTok, ej. "CXXXXXXXXXXXXXXX"
  },

  enlaces: {
    estadoCuenta: "https://www.progrxweb.com/WS_CSG/",
    tiendita: "https://tienditacsg.com",                         // PENDIENTE: confirmar cuál dominio queda (hay dos)
    facebook: "https://www.facebook.com/CoopeSanGabrielRL",
    instagram: "https://www.instagram.com/coopesangabriel/",
    youtube: "https://www.youtube.com/@coopesangabrielrl9205"
  },

  credicash: {               // Fuente: Productos CSG (8 dic 2026)
    montoMinimo: 150000,      // lo que recibe el cliente (monto libre)
    montoMaximo: 690000,      // monto máximo del crédito (pagaré)
    plazoMinimo: 24,
    plazoMaximo: 36,
    /* Tabla oficial: recibís (libre) → crédito (pagaré) → plazos permitidos */
    tabla: [
      { libre: 150000, pagare: 163500, plazos: [24] },
      { libre: 200000, pagare: 217500, plazos: [24] },
      { libre: 250000, pagare: 271500, plazos: [24] },
      { libre: 300000, pagare: 325500, plazos: [24, 30] },
      { libre: 350000, pagare: 379500, plazos: [24, 30] },
      { libre: 400000, pagare: 433500, plazos: [24, 30] },
      { libre: 450000, pagare: 487500, plazos: [24, 30, 36] },
      { libre: 500000, pagare: 541500, plazos: [24, 30, 36] },
      { libre: 550000, pagare: 595500, plazos: [24, 30, 36] },
      { libre: 600000, pagare: 649500, plazos: [24, 30, 36] },
      { libre: 637500, pagare: 690000, plazos: [24, 30, 36] }
    ],
    comision: 8,              // % de formalización, se rebaja del depósito
    tasaAnual: 42,            // Solo para calcular. No se publica salvo que el cliente pregunte.
    mostrarTasa: false,
    desembolso: "48 horas o menos después de firmar",
    requisitos: [           // Confirmado por la Coope (Silvia Poveda, 8 dic 2026)
      "Ser funcionario público o pensionado",
      "Cédula de identidad vigente",
      "Constancia salarial",
      "Colillas de pago del último mes"
    ]
  },

  /* CrédiTienda: solo financiamiento (no vende de contado) */
  creditiendaCredito: {
    minimo: 100000,           // Confirmado por la Coope (8 dic 2026)
    plazos: [3, 6, 9, 12, 18, 24, 30, 36],   // según el monto de compra
    plazoVitrina: 12,         // plazo con el que se muestra la cuota en la vitrina
    comision: 8,              // % de formalización, se suma al pagaré
    tasaAnual: 38,            // Solo para calcular. No se publica.
    entrega: "en sucursal, por encomienda o por Correos de Costa Rica",
    comercios: "Gollo, Extreme Tech y Muebles Terrasol"
  },

  creditienda: [            // Artículos reales de la tienda (precios del 8 dic 2026). Revisar precios cada mes.
    { nombre: "Xiaomi Redmi Note 17", detalle: "8 GB · 256 GB", precio: 145000, foto: "redmi-note-17.jpg",
      url: "https://tienditacsg.com/producto/xiaomi-redmi-note-17-8gb-256gb-negro/" },
    { nombre: "Laptop HP 15", detalle: "Core 3 · 8 GB · 512 GB", precio: 229000, foto: "hp-15.jpg",
      url: "https://tienditacsg.com/producto/hp-15-fd0331la-core-3-100u-8gb-512gb/" },
    { nombre: "Pantalla Xiaomi 43\"", detalle: "Google TV 2026", precio: 109900, antes: 115000, foto: "xiaomi-tv-43.jpg",
      url: "https://tienditacsg.com/producto/xiaomi-a-43-google-tv-2026/" },
    { nombre: "Nintendo Switch 2", detalle: "Consola", precio: 285000, foto: "switch-2.jpg",
      url: "https://tienditacsg.com/producto/nintendo-switch-2-us/" }
  ],

  planes: [                 // Fuente: Productos CSG (8 dic 2026). Asistencias médicas y Seguros: "por definir".
    {
      id: "funerario",
      nombre: "Planes funerarios",
      icono: "flower",
      color: "orange",
      resumen: "Plan 9 + 2 Villas, con Polini.",
      beneficios: ["Titular + 8 beneficiarios + 2 mascotas", "Sin límite de edad, de frontera a frontera", "50% de descuento en una cremación básica adicional", "Regalía en villas de Playa Avellanas, Guanacaste"],
      precio: 6000,
      precioFijo: true,        // ₡6.000 al mes (no es "desde")
      cubre: "Plan 9 + 2 Villas de Polini x CSG: cubre al titular y a 8 beneficiarios (cualquier persona, reemplazables) más 2 mascotas, sin límite de edad y de frontera a frontera. Incluye 50% de descuento en una cremación básica adicional y una regalía en el complejo de villas de Playa Avellanas, Guanacaste (4 personas, 2 días y 1 noche).",
      costo: "₡6.000 al mes",
      pago: "Rebajo de planilla"
    },
    {
      id: "cuidarte-mas",
      nombre: "Cuidarte Más",
      icono: "heart",
      color: "red",
      resumen: "Plan de salud pensado para vos.",
      beneficios: ["Ópticas", "Beneficios de salud"],
      precio: null,
      cubre: "Plan de salud con beneficios en ópticas",
      costo: "Te lo confirmamos por WhatsApp",
      pago: "Rebajo de planilla"
    },
    {
      id: "seguros-colectivos",
      nombre: "Seguros",
      icono: "shield",
      color: "yellow",
      resumen: "Pólizas colectivas de vida e incendio.",
      beneficios: ["Vida: ₡5.000.000", "Gastos funerarios: ₡2.000.000", "Incendio y rayo"],
      precio: null,
      cubre: "Vida: ₡5.000.000 por muerte natural o accidental y ₡2.000.000 para gastos funerarios. Incendio: incendio y rayo, coberturas C y D, asistencia en el hogar.",
      costo: "Según póliza",
      pago: "Rebajo de planilla"
    },
    {
      id: "asistencia",
      nombre: "Asistencias médicas",
      icono: "lifebuoy",
      color: "green",
      resumen: "Atención médica cuando la necesitás.",
      beneficios: ["Te damos el detalle por WhatsApp"],
      precio: null,
      cubre: "Producto en definición. Te damos el detalle por WhatsApp.",
      costo: "Te lo confirmamos por WhatsApp",
      pago: "Rebajo de planilla"
    }
  ],

  faq: [                    // PENDIENTE: validar respuestas con la cooperativa
    { p: "¿Qué instituciones califican para CrédiCash?", r: "CrédiCash es para funcionarios públicos con pago por rebajo de planilla. Escribinos y te confirmamos si tu institución tiene convenio." },
    { p: "¿Tengo que afiliarme a la Coope?", r: "No. CrédiCash no requiere afiliación ni aporte de capital." },
    { p: "¿Necesito fiador o prima?", r: "No. CrédiCash es sin fiador y sin prima." },
    { p: "¿Puedo cancelar el crédito antes?", r: "Sí. Podés hacer abonos extraordinarios o cancelar el saldo en cualquier momento, sin penalización." },
    { p: "¿Cuánto dura el trámite?", r: "El trámite es 100% en línea, con firma electrónica y validación biométrica. El dinero se deposita en 48 horas o menos después de recibir los documentos firmados." },
    { p: "¿Cuándo empiezo a pagar?", r: "Las cuotas se rebajan de tu planilla a partir del mes siguiente. Las dos primeras incluyen los intereses desde el día de la formalización hasta el cierre de planilla." }
  ]
};
