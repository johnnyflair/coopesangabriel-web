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
    direccion: "Zapote, San José: 150 m oeste del Registro Nacional, Centro Comercial Plaza del Castillo, 2.º piso, local 30",
    horario: "Lunes a viernes, 8:00 a.m. a 5:00 p.m.",
    mapaUrl: "https://waze.com/ul/hd1u0rmgt2"           // Waze, del sitio actual
  },

  /* Medición: pegar aquí los IDs cuando existan las cuentas.
     Vacío = no se carga nada. */
  medicion: {
    ga4: "",          // PENDIENTE: ID de Google Analytics 4, ej. "G-XXXXXXX"
    metaPixel: "",    // PENDIENTE: ID del píxel de Meta, ej. "123456789012345"
    tiktokPixel: ""   // PENDIENTE: ID del píxel de TikTok, ej. "CXXXXXXXXXXXXXXX"
  },

  enlaces: {
    estadoCuenta: "https://www.progrxweb.com/WS_CSG/",
    tiendita: "https://tienditacsg.com",                         // PENDIENTE: confirmar cuál dominio queda (hay dos)
    facebook: "https://www.facebook.com/CoopeSanGabrielRL",
    instagram: "https://www.instagram.com/coopesangabriel/",
    youtube: "https://www.youtube.com/@coopesangabrielrl9205"
  },

  credicash: {
    montoMinimo: 50000,     // PENDIENTE: confirmar
    montoMaximo: 690000,    // Confirmado
    plazoMinimo: 6,         // PENDIENTE: meses
    plazoMaximo: 36,        // PENDIENTE: meses
    pasoPlazo: 6,
    tasaAnual: 24,          // PENDIENTE: tasa anual real (%). Se usa para calcular la cuota.
    mostrarTasa: false,     // Cambiar a true cuando la tasa esté confirmada
    desembolso: "menos de 48 horas",
    requisitos: [           // PENDIENTE: confirmar lista
      "Ser funcionario público con nombramiento vigente",
      "Cédula de identidad vigente",
      "Orden patronal o última colilla de pago"
    ]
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

  planes: [                 // Datos del sitio actual (dic 2026). PENDIENTE: detalle y precio de Cuidarte Más y Asistencia
    {
      id: "funerario",
      nombre: "Planes funerarios",
      icono: "flower",
      color: "orange",
      resumen: "Plan 9 + 2 con beneficio de villas.",
      beneficios: ["Hasta 9 personas y 2 mascotas", "De frontera a frontera, con cremación", "Capillas en sedes y portátiles", "Beneficio de villas vacacionales"],
      precio: 6000,            // "desde" ₡6.000 al mes
      cubre: "Plan 9 + 2: hasta 9 personas y 2 mascotas, cobertura de frontera a frontera, cremación para personas y mascotas, capillas en sedes y portátiles, y beneficio de villas vacacionales.",
      costo: "Desde ₡6.000 al mes",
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
      nombre: "Asistencias",
      icono: "lifebuoy",
      color: "green",
      resumen: "Ayuda cuando la necesitás.",
      beneficios: ["Asistencia en el hogar"],
      precio: null,
      cubre: "Asistencia en el hogar",
      costo: "Te lo confirmamos por WhatsApp",
      pago: "Rebajo de planilla"
    }
  ],

  faq: [                    // PENDIENTE: validar respuestas con la cooperativa
    { p: "¿Qué instituciones califican para CrédiCash?", r: "CrédiCash es para funcionarios públicos con pago por rebajo de planilla. Escribinos y te confirmamos si tu institución tiene convenio." },
    { p: "¿Tengo que afiliarme a la Coope?", r: "No. CrédiCash no requiere afiliación ni aporte de capital." },
    { p: "¿Necesito fiador o prima?", r: "No. CrédiCash es sin fiador y sin prima." },
    { p: "¿Puedo cancelar el crédito antes?", r: "Sí. No cobramos penalización por pago anticipado." },
    { p: "¿Cuánto dura el trámite?", r: "El trámite es 100% digital y el desembolso se realiza en menos de 48 horas una vez aprobado." }
  ]
};
