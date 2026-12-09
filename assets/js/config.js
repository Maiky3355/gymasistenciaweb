/**
 * GymAsistencia SaaS - Configuración editable sin backend
 * Editá precios, planes, límites de socios, WhatsApp y temas aquí.
 */
window.GYMASISTENCIA_CONFIG = {
  brand: {
    name: "GymAsistencia",
    tagline: "Gestión inteligente para gimnasios y centros de entrenamiento",
    iconPath: "assets/img/icon-512.png",
    whatsappNumber: "5491125275189",
    whatsappDefaultMessage: "Hola! Quiero consultar por GymAsistencia para mi gimnasio.",
    currencySymbol: "$",
    currencyCode: "ARS"
  },

  themes: {
    violeta: {
      label: "Violeta",
      primary: "#6a1b9a",
      primaryDark: "#4a148c",
      primaryLight: "#f3e5f5",
      accent: "#8e24aa",
      swatch: "#6a1b9a"
    },
    verde: {
      label: "Verde",
      primary: "#1b7a43",
      primaryDark: "#12542e",
      primaryLight: "#e8f5ee",
      accent: "#2e7d32",
      swatch: "#1b7a43"
    },
    negro: {
      label: "Negro",
      primary: "#18181b",
      primaryDark: "#09090b",
      primaryLight: "#f4f4f5",
      accent: "#3f3f46",
      swatch: "#18181b"
    },
    celeste: {
      label: "Celeste",
      primary: "#0284c7",
      primaryDark: "#0369a1",
      primaryLight: "#e0f2fe",
      accent: "#0ea5e9",
      swatch: "#0284c7"
    },
    azul: {
      label: "Azul",
      primary: "#1d4ed8",
      primaryDark: "#1e40af",
      primaryLight: "#dbeafe",
      accent: "#2563eb",
      swatch: "#1d4ed8"
    },
    naranja: {
      label: "Naranja",
      primary: "#c2410c",
      primaryDark: "#9a3412",
      primaryLight: "#ffedd5",
      accent: "#ea580c",
      swatch: "#c2410c"
    }
  },

  defaultTheme: "violeta",

  plans: [
    {
      id: "prueba-free",
      name: "Prueba Free",
      badge: "Prueba gratuita",
      featured: false,
      isFree: true,
      price: 0,
      priceLabel: "Gratis",
      period: "/ 15 días",
      maxMembers: "Sin Límites",
      billingNote: "Promoción inicial: cargá todos tus socios activos. Luego se actualiza al plan según socios activos.",
      summary: "Probá el sistema completo en tu gimnasio durante 15 días y comprobá la experiencia de socios y administrador.",
      features: [
        "Sin límites de socios",
        "Duración: 15 días de prueba",
        "Aviso de vencimiento: 3 días antes",
        "Vista socio completa + gestión administrador",
        "Check-in QR, reservas, rutinas y nutricionista"
      ],
      ctaLabel: "Activar Prueba Free",
      whatsappMessage: "Hola! Quiero activar la *Prueba Free* (15 días, sin límites de socios) de GymAsistencia para mi gimnasio."
    },
    {
      id: "inicial",
      name: "Inicial",
      badge: "Arranque",
      featured: false,
      isFree: false,
      price: 39999,
      period: "/ mes",
      maxMembers: 100,
      billingNote: "Hasta 100 socios activos",
      summary: "Ideal para gimnasios y estudios en crecimiento que buscan ordenar reservas, asistencia y cuotas.",
      features: [
        "Hasta 100 socios activos",
        "Tolerancia: 3 días",
        "Aviso de vencimiento: 3 días antes",
        "Reservas de clases, check-in QR y grilla semanal",
        "Rutinas, nutricionista y cobros con Mercado Pago"
      ],
      ctaLabel: "Elegir Inicial",
      whatsappMessage: "Hola! Me interesa el plan *Inicial* ($39.999 / mes, hasta 100 socios activos) de GymAsistencia."
    },
    {
      id: "medio",
      name: "Medio",
      badge: "Más elegido",
      featured: true,
      isFree: false,
      price: 59999,
      period: "/ mes",
      maxMembers: 299,
      billingNote: "Hasta 299 socios activos",
      summary: "El equilibrio ideal para gimnasios con alto movimiento diario de clases y salones.",
      features: [
        "Hasta 299 socios activos",
        "Tolerancia: 3 días",
        "Aviso de vencimiento: 3 días antes",
        "Todas las funciones de socio y panel administrador",
        "Cobros Mercado Pago, rutinas, nutrición y colores"
      ],
      ctaLabel: "Elegir Medio",
      whatsappMessage: "Hola! Quiero contratar o consultar por el plan *Medio* ($59.999 / mes, hasta 299 socios activos) de GymAsistencia."
    },
    {
      id: "premium",
      name: "Premium",
      badge: "Expansión",
      featured: false,
      isFree: false,
      price: 89999,
      period: "/ mes",
      maxMembers: 500,
      billingNote: "Hasta 500 socios activos",
      summary: "Pensado para centros deportivos de gran volumen con múltiples disciplinas y profesores.",
      features: [
        "Hasta 500 socios activos",
        "Tolerancia: 3 días",
        "Aviso de vencimiento: 3 días antes",
        "Soporte prioritario por WhatsApp"
      ],
      ctaLabel: "Elegir Premium",
      whatsappMessage: "Hola! Me interesa el plan *Premium* ($89.999 / mes, hasta 500 socios activos) de GymAsistencia."
    },
    {
      id: "platinum",
      name: "Platinum",
      badge: "Alta escala",
      featured: false,
      isFree: false,
      price: 139999,
      period: "/ mes",
      maxMembers: 900,
      billingNote: "Hasta 900 socios activos",
      summary: "Máxima capacidad operativa para gimnasios de gran escala y sedes de alta concurrencia.",
      features: [
        "Hasta 900 socios activos",
        "Tolerancia: 3 días",
        "Aviso de vencimiento: 3 días antes",
        "Acompañamiento dedicado y soporte prioritario"
      ],
      ctaLabel: "Elegir Platinum",
      whatsappMessage: "Hola! Busco el plan *Platinum* ($139.999 / mes, hasta 900 socios activos) de GymAsistencia."
    }
  ],

  screenshots: [
    {
      file: "assets/img/screen-inicio.jpg",
      tab: "Inicio",
      title: "Inicio y Membresía Activa",
      desc: "Bienvenida personalizada, accesos rápidos a Reservar, Check-in, Rutina y Mis reservas, estado de membresía y botón directo a WhatsApp del gym."
    },
    {
      file: "assets/img/screen-clases.jpg",
      tab: "Clases",
      title: "Reserva de Clases y Cupos",
      desc: "Confirmación instantánea de reserva, visualización de plan vigente, disciplinas habilitadas, salón, lugares libres y quiénes asisten."
    },
    {
      file: "assets/img/screen-semanal.png",
      tab: "Semanal",
      title: "Grilla Semanal por Salón",
      desc: "Cronograma claro por día y horario (Jumping, Bici, etc.) filtrable por salón para que los socios organicen su semana."
    },
    {
      file: "assets/img/screen-reservas-qr.png",
      tab: "Mis Reservas / QR",
      title: "Confirmación de Presencia y QR",
      desc: "Check-in escaneando QR o ingresando código, contador de presencias del día y gestión de reservas activas o pasadas."
    },
    {
      file: "assets/img/screen-rutina.png",
      tab: "Rutina",
      title: "Rutinas Asignadas",
      desc: "Rutinas organizadas por día, series, repeticiones y notas motivacionales asignadas desde la gestión del gimnasio."
    },
    {
      file: "assets/img/screen-nutricionista.jpg",
      tab: "Nutricionista",
      title: "Plan Alimentario y Reglas Prácticas",
      desc: "Seguimiento nutricional con profesional asignado, vigencia del plan, reglas prácticas de ajuste y comidas detalladas."
    },
    {
      file: "assets/img/screen-planes-mp.jpg",
      tab: "Cobros / Planes",
      title: "Renovación y Mercado Pago",
      desc: "Selección de plan, cálculo de días vigentes y adelanto de cuota con pago directo por Mercado Pago o consulta por WhatsApp."
    },
    {
      file: "assets/img/screen-colores.png",
      tab: "Colores",
      title: "Personalización de Interfaz",
      desc: "Selección de color de interfaz (Verde, Negro, Celeste, Violeta, Azul, Naranja) y vinculación/desvinculación de gimnasio."
    }
  ]
};
