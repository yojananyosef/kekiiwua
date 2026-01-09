export const BRAND = {
  name: 'Kekiiwua Digital',
  whatsapp: '56929687465',
  minRevenue: '$40.000.000 CLP/mes',
  share: {
    client: 0.6,
    agency: 0.4
  },
  urls: {
    pulidosYa: 'https://pulidosya.vercel.app/'
  }
};

export const MESSAGES = {
  application: (name = '[Nombre]', revenue = '[Monto]') => 
    `Hola, quiero postular mi negocio para una alianza estratégica. Mi empresa es ${name} y facturamos ${revenue} mensual. Estoy interesado en el modelo de riesgo compartido.`,
  caseStudy: 'Hola Kekiiwua, quiero el Caso de Estudio de PulidosYa para ver si mi negocio puede aplicar al modelo de riesgo compartido',
  exitIntent: 'Quiero la evaluación de factibilidad para mi negocio'
};
