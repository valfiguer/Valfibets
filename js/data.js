/* =========================================================
   data.js  –  Datos mock para Valfibets MVP1
   ========================================================= */

const VF_DATA = (() => {
  'use strict';

  /* ---------- Promociones ---------- */
  const promos = [
    {
      id: 'promo-1',
      titulo: 'Bono de Bienvenida',
      descripcion: 'Duplicamos tu primer depósito hasta 200 € en apuestas gratis.',
      condiciones: 'Rollover x6. Cuota mínima 1.50. Solo nuevos usuarios.',
      vigencia: '2026-04-30'
    },
    {
      id: 'promo-2',
      titulo: 'Apuesta Sin Riesgo',
      descripcion: 'Si tu primera apuesta pierde, te devolvemos hasta 20 € como crédito.',
      condiciones: 'Válido para la primera apuesta del día. Cuota mínima 1.80.',
      vigencia: '2026-03-31'
    },
    {
      id: 'promo-3',
      titulo: 'Cashback Semanal',
      descripcion: 'Recupera el 10 % de tus pérdidas netas cada lunes.',
      condiciones: 'Máximo 50 €. Mínimo de actividad semanal requerido.',
      vigencia: '2026-06-30'
    },
    {
      id: 'promo-4',
      titulo: 'Cuotas Mejoradas Fútbol',
      descripcion: 'Cada viernes seleccionamos 3 partidos con cuotas +20 % mejoradas.',
      condiciones: 'Apuesta máxima 10 €. Solo mercado de resultado final.',
      vigencia: '2026-05-31'
    },
    {
      id: 'promo-5',
      titulo: 'Club VIP',
      descripcion: 'Acumula puntos con cada apuesta y canjéalos por premios exclusivos.',
      condiciones: 'Programa por niveles. Consulta tabla de puntos.',
      vigencia: '2026-12-31'
    },
    {
      id: 'promo-6',
      titulo: 'Amigo Referido',
      descripcion: 'Invita a un amigo y ambos recibís 15 € en apuestas gratis.',
      condiciones: 'El referido debe completar registro y primer depósito mínimo de 10 €.',
      vigencia: '2026-09-30'
    }
  ];

  /* ---------- Cuotas demo ---------- */
  const odds = [
    {
      id: 'odd-1',
      deporte: 'Fútbol',
      evento: 'Real Madrid vs Barcelona',
      mercado: '1X2',
      cuota: { local: 2.10, empate: 3.40, visitante: 3.25 },
      updatedAt: Date.now() - 3 * 60 * 1000
    },
    {
      id: 'odd-2',
      deporte: 'Fútbol',
      evento: 'Atlético vs Sevilla',
      mercado: '1X2',
      cuota: { local: 1.85, empate: 3.60, visitante: 4.00 },
      updatedAt: Date.now() - 7 * 60 * 1000
    },
    {
      id: 'odd-3',
      deporte: 'Fútbol',
      evento: 'Valencia vs Betis',
      mercado: '1X2',
      cuota: { local: 2.50, empate: 3.20, visitante: 2.80 },
      updatedAt: Date.now() - 12 * 60 * 1000
    },
    {
      id: 'odd-4',
      deporte: 'Baloncesto',
      evento: 'Lakers vs Celtics',
      mercado: 'Ganador',
      cuota: { local: 1.75, visitante: 2.05 },
      updatedAt: Date.now() - 2 * 60 * 1000
    },
    {
      id: 'odd-5',
      deporte: 'Baloncesto',
      evento: 'Real Madrid vs Barça Basket',
      mercado: 'Ganador',
      cuota: { local: 1.90, visitante: 1.90 },
      updatedAt: Date.now() - 5 * 60 * 1000
    },
    {
      id: 'odd-6',
      deporte: 'Baloncesto',
      evento: 'Baskonia vs Unicaja',
      mercado: 'Ganador',
      cuota: { local: 1.65, visitante: 2.20 },
      updatedAt: Date.now() - 15 * 60 * 1000
    },
    {
      id: 'odd-7',
      deporte: 'Tenis',
      evento: 'Alcaraz vs Djokovic',
      mercado: 'Ganador',
      cuota: { local: 1.95, visitante: 1.85 },
      updatedAt: Date.now() - 1 * 60 * 1000
    },
    {
      id: 'odd-8',
      deporte: 'Tenis',
      evento: 'Sinner vs Medvedev',
      mercado: 'Ganador',
      cuota: { local: 1.70, visitante: 2.10 },
      updatedAt: Date.now() - 4 * 60 * 1000
    },
    {
      id: 'odd-9',
      deporte: 'Tenis',
      evento: 'Nadal vs Zverev',
      mercado: 'Ganador',
      cuota: { local: 2.30, visitante: 1.60 },
      updatedAt: Date.now() - 20 * 60 * 1000
    },
    {
      id: 'odd-10',
      deporte: 'eSports',
      evento: 'T1 vs Gen.G',
      mercado: 'Ganador',
      cuota: { local: 1.55, visitante: 2.40 },
      updatedAt: Date.now() - 8 * 60 * 1000
    },
    {
      id: 'odd-11',
      deporte: 'eSports',
      evento: 'Fnatic vs G2',
      mercado: 'Ganador',
      cuota: { local: 2.00, visitante: 1.80 },
      updatedAt: Date.now() - 6 * 60 * 1000
    },
    {
      id: 'odd-12',
      deporte: 'eSports',
      evento: 'Cloud9 vs Team Liquid',
      mercado: 'Ganador',
      cuota: { local: 2.15, visitante: 1.70 },
      updatedAt: Date.now() - 10 * 60 * 1000
    }
  ];

  /* ---------- FAQ ---------- */
  const faq = [
    {
      id: 'faq-1',
      pregunta: '¿Qué es Valfibets?',
      respuesta: 'Valfibets es una plataforma demo de apuestas deportivas diseñada para mostrar las funcionalidades de una casa de apuestas moderna. No se realizan apuestas con dinero real.'
    },
    {
      id: 'faq-2',
      pregunta: '¿Necesito depositar dinero real?',
      respuesta: 'No. Este sitio es una demostración. No se aceptan depósitos ni se procesan transacciones financieras reales.'
    },
    {
      id: 'faq-3',
      pregunta: '¿Cómo creo una cuenta?',
      respuesta: 'Puedes registrar tu interés dejando tu email en el formulario de acceso anticipado. Te contactaremos cuando la plataforma esté disponible.'
    },
    {
      id: 'faq-4',
      pregunta: '¿Las cuotas que aparecen son reales?',
      respuesta: 'Las cuotas mostradas son datos de demostración y no reflejan mercados reales. Son orientativas para mostrar la experiencia de usuario.'
    },
    {
      id: 'faq-5',
      pregunta: '¿Valfibets es legal?',
      respuesta: 'Esta es una demo sin apuestas reales. Cualquier futura operación cumpliría con la regulación vigente en materia de juego online.'
    },
    {
      id: 'faq-6',
      pregunta: '¿Qué deportes cubriréis?',
      respuesta: 'Planeamos cubrir fútbol, baloncesto, tenis, eSports y más. La oferta se ampliará progresivamente.'
    },
    {
      id: 'faq-7',
      pregunta: '¿Ofrecéis apuestas en vivo?',
      respuesta: 'Sí, la plataforma está diseñada para soportar apuestas en directo con cuotas actualizadas en tiempo real.'
    },
    {
      id: 'faq-8',
      pregunta: '¿Cómo puedo contactar con soporte?',
      respuesta: 'Puedes escribirnos a soporte@valfibets.demo o usar el formulario de contacto en la sección inferior de la página.'
    }
  ];

  /* ---------- Deportes disponibles (para filtros) ---------- */
  const deportes = ['Todos', 'Fútbol', 'Baloncesto', 'Tenis', 'eSports'];

  return { promos, odds, faq, deportes };
})();
