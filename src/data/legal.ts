export type LegalDocId = 'terminos' | 'privacidad' | 'devoluciones';

export interface LegalSection {
  number: string;
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  id: LegalDocId;
  hash: `#${LegalDocId}`;
  shortLabel: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  jurisdiction: string;
  summaryPoints: string[];
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocId, LegalDocument> = {
  terminos: {
    id: 'terminos',
    hash: '#terminos',
    shortLabel: 'Términos y condiciones',
    title: 'Términos y Condiciones de Uso y Compra',
    subtitle:
      'Reglas claras sobre pedidos, precios en RD$, pagos y entregas en toda República Dominicana.',
    updatedAt: 'Diciembre 2026',
    jurisdiction: 'República Dominicana · Ley 358-05 (Pro Consumidor)',
    summaryPoints: [
      'Todos los suplementos son originales, importados y despachados con sello de fábrica intacto.',
      'Confirmas tu pedido sin fricción por WhatsApp antes de pagar o recibir contra entrega.',
      'Los precios en RD$ y el costo por servicio son transparentes antes de confirmar tu compra.',
    ],
    sections: [
      {
        number: '01',
        heading: 'Identificación y alcance del servicio',
        paragraphs: [
          'El presente sitio web es operado por KINETIX RD, comercio dedicado a la venta y distribución de suplementos deportivos multi-marca originales en República Dominicana, con sede operativa en Santo Domingo, Distrito Nacional, y canal oficial de atención por WhatsApp al +1 (809) 631-4386.',
          'Al navegar en este catálogo, agregar productos a tu bolsa o confirmar un pedido por WhatsApp, aceptas estos Términos y Condiciones en conformidad con la Ley General de Protección de los Derechos del Consumidor o Usuario No. 358-05 de la República Dominicana.',
        ],
      },
      {
        number: '02',
        heading: 'Proceso de pedido y confirmación',
        paragraphs: [
          'La selección de productos en la web genera un resumen detallado con unidades, gramajes y sabores para ser enviado a nuestro canal oficial de WhatsApp.',
          'El pedido se considera formalmente confirmado una vez nuestro equipo verifica disponibilidad de stock, sabor elegido y dirección de entrega, enviándote el desglose final y la ventana estimada de despacho.',
        ],
      },
      {
        number: '03',
        heading: 'Precios en RD$ y promociones',
        paragraphs: [
          'Todos los precios publicados están expresados en Pesos Dominicanos (RD$). KINETIX RD se reserva el derecho de actualizar tarifas conforme a costos de importación o disponibilidad de lote, respetando siempre el precio vigente al momento de confirmar tu pedido.',
          'Los descuentos por volumen o cupones promocionales no son acumulables entre sí salvo indicación expresa.',
        ],
      },
      {
        number: '04',
        heading: 'Métodos de pago aceptados',
        paragraphs: [
          'En Gran Santo Domingo ofrecemos pago contra entrega en efectivo o transferencia bancaria verificada al recibir tu pedido, así como transferencia previa.',
          'Para despachos hacia Santiago, Cibao, Punta Cana, zona Este y demás provincias del interior, el pedido se procesa mediante transferencia bancaria verificada a cuentas oficiales en Banco Popular, BHD o Banreservas.',
        ],
      },
      {
        number: '05',
        heading: 'Envíos y tiempos de entrega en RD',
        paragraphs: [
          'Los envíos en Gran Santo Domingo se entregan normalmente en un plazo de hasta 24 horas hábiles mediante mensajería propia. Los envíos al interior del país se realizan en 24 a 48 horas hábiles a través de agencias locales (MetroPac, Caribe Tours o mensajería asegurada).',
          'Los pedidos que igualen o superen RD$3,500 califican para envío gratuito a nivel nacional. Es responsabilidad del cliente proporcionar una dirección válida, teléfono activo y disponibilidad para recibir el paquete.',
        ],
      },
      {
        number: '06',
        heading: 'Aviso nutricional y propiedad intelectual',
        paragraphs: [
          'Todos los productos comercializados son suplementos dietéticos formulados para adultos sanos. No tienen como finalidad diagnosticar, tratar, curar ni prevenir enfermedades, y no sustituyen una alimentación equilibrada ni la orientación de un profesional de la salud.',
          'Las marcas de fabricantes mostradas en el catálogo pertenecen a sus respectivos titulares y se exhiben únicamente para identificar productos originales comercializados.',
        ],
      },
    ],
  },
  privacidad: {
    id: 'privacidad',
    hash: '#privacidad',
    shortLabel: 'Política de privacidad',
    title: 'Política de Privacidad y Protección de Datos',
    subtitle:
      'Cómo protegemos los datos mínimos necesarios para coordinar tus pedidos y entregas, en cumplimiento con la Ley 172-13 de República Dominicana.',
    updatedAt: 'Diciembre 2026',
    jurisdiction: 'República Dominicana · Ley 172-13 (Protección de Datos)',
    summaryPoints: [
      'No pedimos tarjetas en la web ni vendemos, alquilamos o cedemos tu información a terceros.',
      'Solo usamos almacenamiento local del navegador para guardar tu bolsa y comparaciones.',
      'Puedes solicitar acceso, corrección o eliminación de tus datos en cualquier momento por WhatsApp.',
    ],
    sections: [
      {
        number: '01',
        heading: 'Compromiso de privacidad y marco legal',
        paragraphs: [
          'KINETIX RD trata tus datos personales bajo principios de licitud, finalidad, proporcionalidad y confidencialidad, conforme a la Ley Orgánica sobre Protección de Datos de Carácter Personal No. 172-13 de la República Dominicana.',
          'Nuestra tienda web opera bajo minimización de datos: puedes explorar todo el catálogo y comparar porciones sin crear cuenta ni registrarte.',
        ],
      },
      {
        number: '02',
        heading: 'Datos que recopilamos',
        paragraphs: [
          'Al confirmar un pedido voluntariamente a través de WhatsApp, recopilamos únicamente los datos indispensables para despacharlo: nombre completo, número de teléfono, dirección o referencia de entrega en República Dominicana, detalle de los productos solicitados y, cuando corresponda, comprobante de transferencia bancaria.',
          'No recopilamos ni almacenamos números de tarjetas de crédito o débito, contraseñas bancarias ni historiales médicos.',
        ],
      },
      {
        number: '03',
        heading: 'Almacenamiento local y cookies',
        paragraphs: [
          'Este sitio utiliza exclusivamente el almacenamiento local del navegador (localStorage) para conservar tu bolsa de compras si recargas o cierras la pestaña.',
          'No utilizamos cookies publicitarias invasivas ni perfiles de rastreo entre sitios de terceros. Puedes borrar el almacenamiento local vaciando tu bolsa o desde los ajustes de tu navegador.',
        ],
      },
      {
        number: '04',
        heading: 'Uso de la información y terceros autorizados',
        paragraphs: [
          'Tus datos se emplean únicamente para confirmar disponibilidad, coordinar la ruta de entrega, emitir constancia de compra y brindar soporte posventa.',
          'Solo compartimos tu nombre, teléfono y punto de entrega con el mensajero propio o la agencia de transporte nacional (MetroPac o Caribe Tours) estrictamente para entregar tu pedido.',
        ],
      },
      {
        number: '05',
        heading: 'Seguridad y conservación de registros',
        paragraphs: [
          'Conservamos los registros mínimos de pedido durante el período necesario para respaldar garantías de despacho, soporte posventa y cumplimiento contable local.',
          'Las comunicaciones iniciadas vía WhatsApp se transmiten bajo el cifrado de extremo a extremo de dicha plataforma.',
        ],
      },
      {
        number: '06',
        heading: 'Tus derechos sobre tus datos (ARCO)',
        paragraphs: [
          'Conforme a la Ley 172-13, tienes derecho a acceder, rectificar, actualizar o solicitar la supresión definitiva de tus datos de contacto de nuestros registros comerciales.',
          'Para ejercer estos derechos, escríbenos a nuestro WhatsApp oficial +1 (809) 631-4386 indicando «Privacidad de datos» y atenderemos tu solicitud en un máximo de 5 días hábiles.',
        ],
      },
    ],
  },
  devoluciones: {
    id: 'devoluciones',
    hash: '#devoluciones',
    shortLabel: 'Devoluciones y garantía',
    title: 'Política de Devoluciones y Garantía de Sellado',
    subtitle:
      'Respaldo directo en todos tus envases originales y procedimiento ágil ante cualquier error de despacho o daño en tránsito.',
    updatedAt: 'Diciembre 2026',
    jurisdiction: 'República Dominicana · Ley 358-05 (Pro Consumidor)',
    summaryPoints: [
      'Todos los envases se entregan sellados de fábrica con lote y fecha de vencimiento vigentes.',
      'Cuentas con 48 horas tras la entrega para reportar cualquier error o daño de transporte.',
      'Por seguridad sanitaria, solo aplican devoluciones en envases cerrados con sello intacto.',
    ],
    sections: [
      {
        number: '01',
        heading: 'Garantía de autenticidad y sellado de fábrica',
        paragraphs: [
          'Cada producto despachado por KINETIX RD cuenta con sello térmico exterior e interior original del fabricante, etiqueta íntegra y fecha de vencimiento vigente.',
          'Recomendamos inspeccionar el envase y su sello en el momento de recibir el pedido de manos del mensajero o al retirar en agencia.',
        ],
      },
      {
        number: '02',
        heading: 'Plazo y requisitos para reportar incidencias',
        paragraphs: [
          'Si recibes un producto distinto al solicitado, con envase golpeado/roto durante el traslado o con el sello comprometido, comunícalo dentro de las primeras 48 horas posteriores a la entrega vía WhatsApp al +1 (809) 631-4386.',
          'Para agilizar la validación, adjunta una fotografía clara del envase recibido, el sello superior y el detalle de tu pedido.',
        ],
      },
      {
        number: '03',
        heading: 'Condiciones sanitarias para cambios y devoluciones',
        paragraphs: [
          'Por tratarse de productos de consumo humano y normativa sanitaria, no es posible aceptar cambios ni devoluciones de suplementos que hayan sido abiertos, consumidos parcialmente o cuyo sello de seguridad haya sido retirado o perforado.',
          'Para cambios voluntarios de sabor o presentación en un producto entregado correctamente, el envase debe permanecer 100% sellado y el cliente cubre el costo logístico de recogida y nuevo envío dentro de los primeros 5 días calendario.',
        ],
      },
      {
        number: '04',
        heading: 'Reposición sin costo o reembolso',
        paragraphs: [
          'Cuando se confirme un error de despacho atribuible a KINETIX RD o un daño ocurrido durante el envío asegurado, asumimos el 100% del costo de cambio y reposición prioritaria.',
          'Si prefieres reembolso en lugar de reposición, devolvemos el monto total pagado mediante transferencia bancaria (Popular, BHD o Banreservas) en un plazo de 24 a 72 horas hábiles una vez recibido el envase de vuelta.',
        ],
      },
    ],
  },
};

export const LEGAL_DOC_ORDER: LegalDocId[] = ['terminos', 'privacidad', 'devoluciones'];

export function parseLegalHash(hash: string): LegalDocId | null {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized === 'terminos' || normalized === 'privacidad' || normalized === 'devoluciones') {
    return normalized;
  }
  return null;
}
