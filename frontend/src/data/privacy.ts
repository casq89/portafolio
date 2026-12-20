import { legalAddress, legalApp, legalEmail, legalOwner, legalPhone, legalUpdatedAt, type LegalDocument } from './legal';

export const privacy: LegalDocument = {
  path: '~/privacy',
  title: `Política de privacidad de ${legalApp}`,
  description: `Cómo ${legalApp} trata los datos de las cuentas y el contenido que se conectan a la aplicación.`,
  updatedAt: legalUpdatedAt,
  sections: [
    {
      id: 'controller',
      heading: '1. Responsable del tratamiento',
      paragraphs: [
        `El responsable del tratamiento de los datos es ${legalOwner}, con domicilio en Envigado, Antioquia (Colombia), dirección ${legalAddress}, teléfono ${legalPhone} y correo ${legalEmail}.`,
        'Esta política se rige por la Ley 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y demás normas colombianas de protección de datos personales. Cuando corresponda, también respeta los derechos que el Reglamento General de Protección de Datos (RGPD) reconoce a las personas en la Unión Europea.',
      ],
    },
    {
      heading: `2. Qué es ${legalApp}`,
      paragraphs: [
        `${legalApp} es una herramienta para programar y publicar contenido propio en Instagram, Facebook, YouTube y TikTok a través de las API oficiales de cada plataforma, y para consultar las métricas de esas publicaciones. Algunas cuentas tienen además la «Fábrica», que crea videos cortos, imágenes con texto y carruseles a partir de un tema con ayuda de inteligencia artificial. El acceso es por invitación: cada persona entra con su correo y su contraseña, y solo ve su propio contenido y sus propias métricas.`,
      ],
    },
    {
      id: 'data',
      heading: '3. Datos que tratamos',
      items: [
        'Datos de tu cuenta: nombre, correo electrónico, fecha de registro y contraseña, que se guarda cifrada de forma irreversible (nadie puede leerla).',
        'Contenido que subes para publicar: imágenes, videos, textos, títulos, etiquetas, hashtags, fecha y hora de publicación y opciones de visibilidad.',
        'Si usas la Fábrica: los temas que escribes, los temas que te sugerimos, los guiones, textos, voces, imágenes y videos que se crean, las imágenes que subes para usarlas en ellos y las descripciones de las imágenes que pides crear. A las imágenes que subes a la Fábrica les quitamos los datos ocultos, como el lugar o la cámara, antes de guardarlas.',
        'Credenciales de conexión: los tokens de acceso que entregan Meta, Google y TikTok al autorizar la aplicación, y los identificadores de las cuentas conectadas (página de Facebook, cuenta profesional de Instagram, canal de YouTube y cuenta de TikTok).',
        'Información básica del perfil que la plataforma entrega al conectar la cuenta, como el nombre visible, la foto de perfil o el identificador de usuario.',
        'Métricas de las publicaciones hechas con la aplicación: reacciones, comentarios, compartidos, visualizaciones y estadísticas de los videos.',
        'Registros técnicos: estado de cada publicación, errores devueltos por las plataformas y los registros habituales del servidor.',
      ],
      paragraphs: [
        `${legalApp} no recopila datos de tus seguidores, mensajes privados, contactos ni datos de pago, y no usa cookies de seguimiento ni herramientas de analítica. Solo usa una cookie propia, necesaria para mantener tu sesión iniciada, que caduca a los 30 días o al cerrar sesión.`,
      ],
    },
    {
      heading: '4. Para qué usamos los datos',
      items: [
        'Darte acceso a la aplicación y enviarte los correos necesarios para usarla, como la invitación o el cambio de contraseña.',
        'Publicar el contenido en las redes y en la fecha que elegiste.',
        'Sugerirte temas y crear en la Fábrica los guiones, los textos, las voces, las imágenes, los carruseles y los videos que pides.',
        'Mostrar el estado de cada publicación y reintentar las que fallen.',
        'Mostrar las métricas de las publicaciones dentro de la aplicación.',
        'Mantener la seguridad y el funcionamiento técnico del servicio.',
      ],
      paragraphs: [
        'Los datos no se venden, no se usan para publicidad, no se usan para crear perfiles de las personas y no los usamos para entrenar modelos de inteligencia artificial. Lo que la Fábrica envía a sus proveedores de inteligencia artificial, descrito en la sección 7, lo tratan ellos según sus propias condiciones.',
      ],
    },
    {
      id: 'permissions',
      heading: '5. Permisos que solicitamos a cada plataforma',
      items: [
        'Meta (Facebook e Instagram): pages_show_list, pages_read_engagement, pages_manage_posts, pages_read_user_content, read_insights, instagram_basic, instagram_content_publish e instagram_manage_insights, para publicar en la página y en la cuenta profesional conectadas y leer sus métricas.',
        'Google (YouTube Data API v3): youtube.upload, para subir a tu canal los videos que programas, y youtube.readonly, para mostrar el nombre de tu canal y leer las estadísticas de esos videos.',
        'TikTok: user.info.basic y video.publish, para identificar la cuenta y publicar los videos que programas.',
      ],
      paragraphs: [
        'Solo se solicitan los permisos imprescindibles para estas funciones, y cada plataforma te muestra la lista antes de que la autorices.',
      ],
    },
    {
      id: 'google',
      heading: '6. Datos de Google y YouTube',
      paragraphs: [
        `${legalApp} usa los Servicios de API de YouTube. Al conectar tu canal aceptas los Términos de Servicio de YouTube, y la Política de privacidad de Google se aplica a los datos que Google trata.`,
        `El uso y la transferencia a cualquier otra aplicación de la información recibida de las API de Google por parte de ${legalApp} se ajustará a la Política de datos de usuario de los servicios de API de Google, incluidos los requisitos de uso limitado.`,
        'Los datos obtenidos de Google (el nombre de tu canal y las estadísticas de los videos publicados con la aplicación) solo se usan para mostrártelos dentro de la aplicación. No se venden, no se usan para publicidad ni para entrenar modelos de inteligencia artificial, y no se comparten con terceros, salvo con los proveedores de infraestructura indicados en la sección 7, que solo los tratan para prestar ese servicio.',
      ],
      links: [
        { label: 'Términos de Servicio de YouTube', href: 'https://www.youtube.com/t/terms' },
        { label: 'Política de privacidad de Google', href: 'https://policies.google.com/privacy' },
        {
          label: 'Política de datos de usuario de los servicios de API de Google',
          href: 'https://developers.google.com/terms/api-services-user-data-policy',
        },
        { label: 'Revocar el acceso desde tu cuenta de Google', href: 'https://myaccount.google.com/permissions' },
      ],
    },
    {
      id: 'sharing',
      heading: '7. Con quién compartimos los datos',
      paragraphs: [
        'El contenido y los datos necesarios para publicar solo se envían a la plataforma de destino (Meta, Google o TikTok) cuando tú lo programas. Además, la aplicación usa proveedores de infraestructura (alojamiento, red, como Cloudflare, copias de seguridad, también en Cloudflare, y envío de correos, como Resend, que recibe tu nombre y tu correo), que tratan los datos solo para prestar ese servicio.',
        'La Fábrica usa proveedores de inteligencia artificial, que solo reciben lo necesario para cada paso y solo cuando lo pides: Anthropic (Claude) recibe el tema que escribes, para redactar y revisar el guion o los textos, y tus temas anteriores cuando pides que te sugiera otros; ElevenLabs recibe el texto del guion, para crear la voz de los videos; y fal.ai, con modelos de otras empresas, recibe la descripción de la imagen que quieres crear. No les enviamos tu nombre, tu correo, las imágenes que subes, tus métricas ni ningún dato obtenido de Meta, Google o TikTok. Por eso, no escribas datos personales en los temas ni en las descripciones.',
        'Las publicaciones las ejecuta n8n, una herramienta de automatización instalada en nuestros propios servidores. n8n puede enviar a su fabricante, n8n GmbH (Alemania), datos técnicos de uso de la herramienta, como la versión instalada o qué funciones se usan, con el fin de mejorar su producto. Esos datos no incluyen tu contenido, tus métricas ni tus credenciales.',
        'El responsable administra las cuentas de usuario (nombre, correo, estado y fecha de registro). La aplicación no le muestra el contenido ni las métricas de otros usuarios.',
        'No compartimos datos con ningún otro tercero, salvo cuando lo exija una autoridad competente conforme a la ley.',
      ],
      links: [
        { label: 'Privacidad de Anthropic', href: 'https://www.anthropic.com/legal/privacy' },
        { label: 'Privacidad de ElevenLabs', href: 'https://elevenlabs.io/privacy-policy' },
        { label: 'Privacidad de fal.ai', href: 'https://fal.ai/legal/privacy-policy' },
      ],
    },
    {
      id: 'transfers',
      heading: '8. Transferencia internacional',
      paragraphs: [
        'Meta, Google y TikTok tratan los datos en servidores ubicados fuera de Colombia, principalmente en Estados Unidos, igual que Resend y que los proveedores de la Fábrica (Anthropic, ElevenLabs y fal.ai). Cloudflare puede guardar las copias de seguridad también fuera de Colombia, y n8n GmbH trata sus datos en la Unión Europea. Al conectar tus cuentas, o al usar la Fábrica, autorizas esa transferencia, que es necesaria para publicar en esas plataformas o crear lo que pides, y que se rige por sus propias políticas de privacidad.',
      ],
    },
    {
      id: 'retention',
      heading: '9. Conservación',
      items: [
        'Los datos de tu cuenta se conservan mientras la tengas y se eliminan cuando la eliminas o pides cerrarla.',
        'El contenido, los registros de publicación y las métricas se conservan hasta 2 años desde la fecha de publicación y después se eliminan.',
        'Fábrica: cada video terminado se conserva 30 días y después se elimina. Los temas, guiones y voces se conservan hasta que eliminas el reel; las imágenes con texto y los carruseles, hasta que los eliminas, igual que las imágenes que subes. Los temas que te sugerimos se conservan mientras tengas la cuenta. Todo se elimina con tu cuenta. Lo que guardas en Publicaciones sigue el plazo de las publicaciones. De las imágenes creadas con inteligencia artificial guardamos también la fecha, el modelo y el costo de cada una, para controlar el cupo mensual, mientras tengas la cuenta.',
        'Los tokens de acceso se conservan mientras la cuenta esté conectada y se eliminan al desconectarla o al revocar el acceso desde la plataforma.',
        'Copias de seguridad: cada día guardamos en Cloudflare una copia privada de la base de datos y de la herramienta de automatización. No incluye tus archivos de imagen, voz y video. Cada copia se elimina a los 30 días, así que los datos que borres pueden seguir en ellas hasta ese plazo. Solo se usan para recuperar el servicio si hay un fallo.',
        'Puedes pedir la eliminación anticipada en cualquier momento (ver la sección 11).',
      ],
    },
    {
      id: 'security',
      heading: '10. Seguridad',
      paragraphs: [
        'La aplicación se aloja en servidores controlados por su responsable. Ningún sistema es infalible, pero aplicamos estas medidas razonables para proteger los datos:',
      ],
      items: [
        'Cifrado en tránsito: todas las conexiones viajan cifradas con HTTPS (TLS).',
        'Cifrado de credenciales: los tokens de acceso a tus cuentas de Facebook, Instagram, YouTube y TikTok se guardan cifrados, y las contraseñas de los usuarios se guardan cifradas de forma irreversible.',
        'Control de acceso: cada usuario entra con su correo y su contraseña y solo ve su propio contenido y sus métricas. La base de datos y los servicios internos no son accesibles desde internet, solo desde el propio servidor, y la administración del servidor y los despliegues se hacen con llaves SSH.',
        'Archivos: los que deben descargar las plataformas se sirven en direcciones aleatorias imposibles de adivinar en la práctica y dejan de estar disponibles al eliminar la publicación.',
        'Secretos: las credenciales de las plataformas se guardan como secretos cifrados y nunca se publican ni se comparten.',
      ],
    },
    {
      id: 'data-deletion',
      heading: '11. Cómo eliminar tus datos',
      paragraphs: [
        `Puedes eliminar tu cuenta tú mismo en la sección «Cuentas» de la aplicación, con «Eliminar mi cuenta»: se borran en el momento tu usuario, tu contenido (también el de la Fábrica), tus métricas y los tokens, y se revoca el acceso de la aplicación a tus cuentas de Google, Meta y TikTok. Las copias de seguridad que los contengan se eliminan en un máximo de 30 días. Lo que ya se publicó sigue en cada plataforma.`,
        `Si no puedes entrar, escribe a ${legalEmail} con el asunto «Eliminación de datos» desde el correo de tu cuenta, o indica la cuenta conectada. Eliminaremos tu cuenta, el contenido, las métricas y los tokens asociados, y te confirmaremos por correo en un plazo máximo de 15 días hábiles.`,
        'Puedes desconectar tus cuentas de Facebook, Instagram, YouTube y TikTok cuando quieras desde la sección «Cuentas» de la aplicación: sus tokens se eliminan en ese momento y se revoca el acceso en Google, TikTok o Meta (Facebook e Instagram comparten el acceso, que se revoca al desconectar las dos). También puedes quitar el acceso directamente desde cada plataforma: en Facebook, desde Configuración > Integraciones comerciales (o Apps y sitios web); en Google, desde la página de permisos de tu cuenta; y en TikTok, desde Configuración y privacidad > Seguridad > Apps y servicios. Al revocar el acceso, la aplicación deja de poder publicar o leer datos de esa cuenta.',
      ],
    },
    {
      id: 'rights',
      heading: '12. Tus derechos',
      paragraphs: [
        'Como titular de los datos tienes derecho a conocer, actualizar y rectificar tus datos; solicitar prueba de la autorización que diste; ser informado sobre el uso que se les da; revocar la autorización o pedir que se eliminen; acceder a ellos gratis; y presentar quejas ante la Superintendencia de Industria y Comercio (SIC). Si estás en la Unión Europea también tienes derecho a la portabilidad, a oponerte al tratamiento o limitarlo y a reclamar ante tu autoridad de control.',
        `Para ejercerlos escribe a ${legalEmail} o llama al ${legalPhone}. Las consultas se responden en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles, según la Ley 1581 de 2012.`,
      ],
    },
    {
      id: 'minors',
      heading: '13. Menores de edad',
      paragraphs: [
        `${legalApp} no está dirigido a menores de 18 años y no trata a sabiendas datos de menores.`,
      ],
    },
    {
      id: 'changes',
      heading: '14. Cambios en esta política',
      paragraphs: [
        'Si esta política cambia, publicaremos la nueva versión en esta misma página con su fecha de actualización. Si el cambio es importante, avisaremos por correo a los usuarios con cuentas conectadas.',
      ],
    },
    {
      id: 'contact',
      heading: '15. Contacto',
      paragraphs: [`${legalOwner}, ${legalAddress}.`],
      links: [
        { label: legalEmail, href: `mailto:${legalEmail}` },
        { label: legalPhone, href: 'tel:+576044222567' },
        { label: 'Términos de servicio', href: '/terms' },
      ],
    },
  ],
};
