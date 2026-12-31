import type { Localized } from '../i18n';
import { legalAddress, legalApp, legalEmail, legalOwner, legalPhone, legalUpdatedAt, type LegalDocument } from './legal';

export const privacy: Localized<LegalDocument> = {
  path: '~/privacy',
  title: { en: `${legalApp} Privacy Policy`, es: `Política de privacidad de ${legalApp}` },
  description: {
    en: `How ${legalApp} handles the data of the accounts and the content connected to the application.`,
    es: `Cómo ${legalApp} trata los datos de las cuentas y el contenido que se conectan a la aplicación.`,
  },
  updatedAt: legalUpdatedAt,
  sections: [
    {
      id: 'controller',
      heading: { en: '1. Data controller', es: '1. Responsable del tratamiento' },
      paragraphs: [
        {
          en: `This Privacy Policy applies to ${legalApp} (“the application”), available at casq89.com and publisher.casq89.com. The controller of the data is ${legalOwner}, domiciled in Envigado, Antioquia (Colombia), address ${legalAddress}, phone ${legalPhone} and email ${legalEmail}.`,
          es: `Esta política de privacidad se aplica a ${legalApp} («la aplicación»), disponible en casq89.com y publisher.casq89.com. El responsable del tratamiento de los datos es ${legalOwner}, con domicilio en Envigado, Antioquia (Colombia), dirección ${legalAddress}, teléfono ${legalPhone} y correo ${legalEmail}.`,
        },
        {
          en: 'This policy is governed by Law 1581 of 2012, Decree 1377 of 2013 (compiled in Decree 1074 of 2015) and other Colombian personal data protection rules. Where applicable, it also respects the rights that the General Data Protection Regulation (GDPR) grants to people in the European Union.',
          es: 'Esta política se rige por la Ley 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y demás normas colombianas de protección de datos personales. Cuando corresponda, también respeta los derechos que el Reglamento General de Protección de Datos (RGPD) reconoce a las personas en la Unión Europea.',
        },
      ],
    },
    {
      heading: { en: `2. What ${legalApp} is`, es: `2. Qué es ${legalApp}` },
      paragraphs: [
        {
          en: `${legalApp} is a tool to schedule and publish your own content on Instagram, Facebook, YouTube and TikTok through the official APIs of each platform, and to check the metrics of those posts. Some accounts also have the “Factory”, which creates short videos, images with text and carousels from a topic with the help of artificial intelligence. You create your account with your email or with Google, or you receive an invitation: each person logs in with their email and password, or with Google, and only sees their own content and their own metrics.`,
          es: `${legalApp} es una herramienta para programar y publicar contenido propio en Instagram, Facebook, YouTube y TikTok a través de las API oficiales de cada plataforma, y para consultar las métricas de esas publicaciones. Algunas cuentas tienen además la «Fábrica», que crea videos cortos, imágenes con texto y carruseles a partir de un tema con ayuda de inteligencia artificial. Creas tu cuenta con tu correo o con Google, o recibes una invitación: cada persona entra con su correo y su contraseña, o con Google, y solo ve su propio contenido y sus propias métricas.`,
        },
      ],
    },
    {
      id: 'data',
      heading: { en: '3. Data we process', es: '3. Datos que tratamos' },
      items: [
        {
          en: 'Data of your account: name, email address, registration date, when you accepted the terms, the language you use the application in and password, which is stored irreversibly encrypted (nobody can read it). If you log in with Google, we receive your name, your email and the identifier of your Google account; we do not receive your Google password.',
          es: 'Datos de tu cuenta: nombre, correo electrónico, fecha de registro, cuándo aceptaste los términos, idioma en el que usas la aplicación y contraseña, que se guarda cifrada de forma irreversible (nadie puede leerla). Si entras con Google, recibimos tu nombre, tu correo y el identificador de tu cuenta de Google; no recibimos tu contraseña de Google.',
        },
        {
          en: 'Content you upload to publish: images, videos, texts, titles, tags, hashtags, date and time of publication and visibility options.',
          es: 'Contenido que subes para publicar: imágenes, videos, textos, títulos, etiquetas, hashtags, fecha y hora de publicación y opciones de visibilidad.',
        },
        {
          en: 'If you use the Factory: the topics you write, the details of your brand if you fill them in (name, what you offer, audience, tone, what makes you different, how to contact you and your logo), the topics we suggest to you, the scripts, texts, voices, images and videos that are created, the images you upload to use in them and the descriptions of the images you ask to create. We remove hidden data, such as the place or the camera, from the images you upload to the Factory before storing them.',
          es: 'Si usas la Fábrica: los temas que escribes, los datos de tu marca si los llenas (nombre, qué ofreces, público, tono, qué te diferencia, cómo contactarte y tu logo), los temas que te sugerimos, los guiones, textos, voces, imágenes y videos que se crean, las imágenes que subes para usarlas en ellos y las descripciones de las imágenes que pides crear. A las imágenes que subes a la Fábrica les quitamos los datos ocultos, como el lugar o la cámara, antes de guardarlas.',
        },
        {
          en: 'Your voice, only if you decide to create it in the Factory: the recording you make or upload, the voice created from it, a sample of that voice, the name you give it and the date you authorized it. Your voice can identify you, so it is sensitive data: giving it is optional, and you can use the whole application without it.',
          es: 'Tu voz, solo si decides crearla en la Fábrica: la grabación que haces o subes, la voz que se crea con ella, una muestra de esa voz, el nombre que le pones y la fecha en que lo autorizaste. Tu voz puede identificarte, así que es un dato sensible: darla es opcional y puedes usar toda la aplicación sin ella.',
        },
        {
          en: 'Credits: your balance and each movement (what was charged or returned, for which action and when), the promotional codes you redeem and the number of posts of the month, to apply the free quota.',
          es: 'Créditos: tu saldo y cada movimiento (qué se cobró o se devolvió, por qué acción y cuándo), los códigos promocionales que canjeas y el número de publicaciones del mes, para aplicar el cupo gratis.',
        },
        {
          en: 'Purchases: the pack, the amount, the date, the status, the payment method (for example, card or Nequi) and the reference and transaction number of each payment. The details of your card or your bank account are entered on the page of Wompi: the application does not receive or store them.',
          es: 'Compras: el paquete, el valor, la fecha, el estado, el medio de pago (por ejemplo, tarjeta o Nequi) y la referencia y el número de transacción de cada pago. Los datos de tu tarjeta o de tu cuenta bancaria los escribes en la página de Wompi: la aplicación no los recibe ni los guarda.',
        },
        {
          en: 'Connection credentials: the access tokens that Meta, Google and TikTok provide when you authorize the application, and the identifiers of the connected accounts (Facebook page, professional Instagram account, YouTube channel and TikTok account).',
          es: 'Credenciales de conexión: los tokens de acceso que entregan Meta, Google y TikTok al autorizar la aplicación, y los identificadores de las cuentas conectadas (página de Facebook, cuenta profesional de Instagram, canal de YouTube y cuenta de TikTok).',
        },
        {
          en: 'Basic profile information that the platform provides when the account is connected, such as the display name, the profile picture or the user identifier.',
          es: 'Información básica del perfil que la plataforma entrega al conectar la cuenta, como el nombre visible, la foto de perfil o el identificador de usuario.',
        },
        {
          en: 'Metrics of the posts made with the application: reactions, comments, shares, views and video statistics.',
          es: 'Métricas de las publicaciones hechas con la aplicación: reacciones, comentarios, compartidos, visualizaciones y estadísticas de los videos.',
        },
        {
          en: 'Technical records: the status of each post, errors returned by the platforms and the usual server logs.',
          es: 'Registros técnicos: estado de cada publicación, errores devueltos por las plataformas y los registros habituales del servidor.',
        },
        {
          en: 'What you send us from Support, together with your name and your email, so that we can answer you.',
          es: 'Lo que nos envías desde Soporte, junto con tu nombre y tu correo, para poder responderte.',
        },
        {
          en: 'Your opinion of the application, if you give it: the stars, the comment and the answers to the survey, linked to your user. We also keep when we asked you for it and whether you closed the question, so as not to insist.',
          es: 'Tu opinión sobre la aplicación, si nos la das: las estrellas, el comentario y las respuestas de la encuesta, asociados a tu usuario. También guardamos cuándo te la pedimos y si cerraste la pregunta, para no insistir.',
        },
      ],
      paragraphs: [
        {
          en: `${legalApp} does not collect data about your followers, private messages, contacts or card or bank account details, and does not use tracking cookies or analytics tools. It only uses a cookie of its own, needed to keep you logged in, which expires after 30 days or when you log out.`,
          es: `${legalApp} no recopila datos de tus seguidores, mensajes privados, contactos ni datos de tarjetas o cuentas bancarias, y no usa cookies de seguimiento ni herramientas de analítica. Solo usa una cookie propia, necesaria para mantener tu sesión iniciada, que caduca a los 30 días o al cerrar sesión.`,
        },
      ],
    },
    {
      heading: { en: '4. What we use the data for', es: '4. Para qué usamos los datos' },
      items: [
        {
          en: 'To give you access to the application and send you the emails needed to use it, such as the one that confirms your email, the invitation, the password change, or the notice that a post failed or that an account was disconnected.',
          es: 'Darte acceso a la aplicación y enviarte los correos necesarios para usarla, como el que confirma tu correo, la invitación, el cambio de contraseña o el aviso de que una publicación falló o de que una cuenta se desconectó.',
        },
        {
          en: 'To publish the content on the networks and on the date you chose.',
          es: 'Publicar el contenido en las redes y en la fecha que elegiste.',
        },
        {
          en: 'To suggest topics to you and create in the Factory the scripts, texts, voices, images, carousels and videos you ask for.',
          es: 'Sugerirte temas y crear en la Fábrica los guiones, los textos, las voces, las imágenes, los carruseles y los videos que pides.',
        },
        {
          en: 'To show the status of each post and retry the ones that fail.',
          es: 'Mostrar el estado de cada publicación y reintentar las que fallen.',
        },
        {
          en: 'To show the metrics of the posts within the application.',
          es: 'Mostrar las métricas de las publicaciones dentro de la aplicación.',
        },
        {
          en: 'To answer what you ask us from Support.',
          es: 'Responder a lo que nos pides desde Soporte.',
        },
        {
          en: 'To know what works and what to improve with the opinions you give us, and to answer you if something went wrong.',
          es: 'Saber qué funciona y qué mejorar con las opiniones que nos das, y responderte si algo salió mal.',
        },
        {
          en: 'To charge the packs you buy, add their credits and keep the records of the sale that the law requires.',
          es: 'Cobrar los paquetes que compras, sumar sus créditos y llevar los registros de la venta que exige la ley.',
        },
        {
          en: 'To maintain the security and the technical operation of the service.',
          es: 'Mantener la seguridad y el funcionamiento técnico del servicio.',
        },
      ],
      paragraphs: [
        {
          en: 'The data is not sold, is not used for advertising, is not used to build profiles of people, and we do not use it to train artificial intelligence models. What the Factory sends to its artificial intelligence providers, described in section 7, is processed by them under their own terms.',
          es: 'Los datos no se venden, no se usan para publicidad, no se usan para crear perfiles de las personas y no los usamos para entrenar modelos de inteligencia artificial. Lo que la Fábrica envía a sus proveedores de inteligencia artificial, descrito en la sección 7, lo tratan ellos según sus propias condiciones.',
        },
      ],
    },
    {
      id: 'permissions',
      heading: {
        en: '5. Permissions we request from each platform',
        es: '5. Permisos que solicitamos a cada plataforma',
      },
      items: [
        {
          en: 'Meta (Facebook and Instagram): pages_show_list, pages_read_engagement, pages_manage_posts, pages_read_user_content, read_insights, instagram_basic, instagram_content_publish and instagram_manage_insights, to publish on the connected page and professional account and read their metrics.',
          es: 'Meta (Facebook e Instagram): pages_show_list, pages_read_engagement, pages_manage_posts, pages_read_user_content, read_insights, instagram_basic, instagram_content_publish e instagram_manage_insights, para publicar en la página y en la cuenta profesional conectadas y leer sus métricas.',
        },
        {
          en: 'Google, if you log in with it: openid, email and profile, to know who you are. This does not give access to your YouTube channel, which is connected separately.',
          es: 'Google, si entras con él: openid, email y profile, para saber quién eres. Esto no da acceso a tu canal de YouTube, que se conecta aparte.',
        },
        {
          en: 'Google (YouTube Data API v3): youtube.upload, to upload to your channel the videos you schedule, and youtube.readonly, to show the name of your channel and read the statistics of those videos.',
          es: 'Google (YouTube Data API v3): youtube.upload, para subir a tu canal los videos que programas, y youtube.readonly, para mostrar el nombre de tu canal y leer las estadísticas de esos videos.',
        },
        {
          en: 'TikTok: user.info.basic and video.publish, to identify the account and publish the videos you schedule, and video.list, to read the statistics (views, likes, comments and shares) of the videos published with the application.',
          es: 'TikTok: user.info.basic y video.publish, para identificar la cuenta y publicar los videos que programas, y video.list, para leer las estadísticas (vistas, likes, comentarios y compartidos) de los videos publicados con la aplicación.',
        },
      ],
      paragraphs: [
        {
          en: 'Only the permissions that are essential for these functions are requested, and each platform shows you the list before you authorize it.',
          es: 'Solo se solicitan los permisos imprescindibles para estas funciones, y cada plataforma te muestra la lista antes de que la autorices.',
        },
      ],
    },
    {
      id: 'google',
      heading: { en: '6. Google and YouTube data', es: '6. Datos de Google y YouTube' },
      paragraphs: [
        {
          en: `${legalApp} uses the YouTube API Services. By connecting your channel you accept the YouTube Terms of Service, and the Google Privacy Policy applies to the data Google processes.`,
          es: `${legalApp} usa los Servicios de API de YouTube. Al conectar tu canal aceptas los Términos de Servicio de YouTube, y la Política de privacidad de Google se aplica a los datos que Google trata.`,
        },
        {
          en: `${legalApp}'s use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.`,
          es: `El uso y la transferencia a cualquier otra aplicación de la información recibida de las API de Google por parte de ${legalApp} se ajustará a la Política de datos de usuario de los servicios de API de Google, incluidos los requisitos de uso limitado.`,
        },
        {
          en: 'If you log in with Google, your name, your email and the identifier of your account are only used to create your user and recognize you when you log in. We do not keep any access token of that login.',
          es: 'Si entras con Google, tu nombre, tu correo y el identificador de tu cuenta solo se usan para crear tu usuario y reconocerte al entrar. No guardamos ningún token de acceso de esa entrada.',
        },
        {
          en: 'The data obtained from Google when you connect YouTube (the name of your channel and the statistics of the videos published with the application) is only used to show it to you within the application. The data obtained from Google is not sold, is not used for advertising or to train artificial intelligence models, and is not shared with third parties, except with the infrastructure providers listed in section 7, which only process it to provide that service.',
          es: 'Los datos obtenidos de Google al conectar YouTube (el nombre de tu canal y las estadísticas de los videos publicados con la aplicación) solo se usan para mostrártelos dentro de la aplicación. Los datos obtenidos de Google no se venden, no se usan para publicidad ni para entrenar modelos de inteligencia artificial, y no se comparten con terceros, salvo con los proveedores de infraestructura indicados en la sección 7, que solo los tratan para prestar ese servicio.',
        },
      ],
      links: [
        { label: { en: 'YouTube Terms of Service', es: 'Términos de Servicio de YouTube' }, href: 'https://www.youtube.com/t/terms' },
        { label: { en: 'Google Privacy Policy', es: 'Política de privacidad de Google' }, href: 'https://policies.google.com/privacy' },
        {
          label: {
            en: 'Google API Services User Data Policy',
            es: 'Política de datos de usuario de los servicios de API de Google',
          },
          href: 'https://developers.google.com/terms/api-services-user-data-policy',
        },
        { label: { en: 'Revoke access from your Google account', es: 'Revocar el acceso desde tu cuenta de Google' }, href: 'https://myaccount.google.com/permissions' },
      ],
    },
    {
      id: 'sharing',
      heading: { en: '7. Who we share the data with', es: '7. Con quién compartimos los datos' },
      paragraphs: [
        {
          en: 'The content and the data needed to publish are only sent to the destination platform (Meta, Google or TikTok) when you schedule it. In addition, the application uses infrastructure providers (hosting, network, such as Cloudflare, backups, also on Cloudflare, and email delivery, such as Resend, which receives your name, your email and the content of the emails, including what you send us from Support and the low ratings with their comment), which process the data only to provide that service.',
          es: 'El contenido y los datos necesarios para publicar solo se envían a la plataforma de destino (Meta, Google o TikTok) cuando tú lo programas. Además, la aplicación usa proveedores de infraestructura (alojamiento, red, como Cloudflare, copias de seguridad, también en Cloudflare, y envío de correos, como Resend, que recibe tu nombre, tu correo y el contenido de los correos, incluido lo que nos envías desde Soporte y las calificaciones bajas con su comentario), que tratan los datos solo para prestar ese servicio.',
        },
        {
          en: 'The Factory uses artificial intelligence providers, which only receive what is needed for each step and only when you ask for it: Anthropic (Claude) receives the topic you write, to draft and review the script or the texts and, in premium reels, to program their animation, of which it checks some frames, and to correct the scene you point out, with the text you write for it, and your previous topics when you ask for suggestions of new ones, together with the details of your brand (not the logo), if you filled them in, for the scripts and the suggestions; when you ask for an image or a carousel with your own photos, it also receives the photos you choose for it, to write texts about what they show; ElevenLabs receives the text of the script, to create the voice of the videos; and fal.ai, with models from other companies, receives the description of the image you want to create, written by you or, in images and carousels with AI images, by Claude from your topic. We do not send them the name or the email of your account, the other images you upload, your metrics or any data obtained from Meta, Google or TikTok. For that reason, do not write personal data in the topics or the descriptions, and in your brand write only contact details you want to publish.',
          es: 'La Fábrica usa proveedores de inteligencia artificial, que solo reciben lo necesario para cada paso y solo cuando lo pides: Anthropic (Claude) recibe el tema que escribes, para redactar y revisar el guion o los textos y, en los reels premium, para programar su animación, de la que revisa algunos fotogramas, y para corregir la escena que señalas, con el texto que escribes para ello, y tus temas anteriores cuando pides que te sugiera otros, junto con los datos de tu marca (no el logo), si los llenaste, para los guiones y las sugerencias; cuando pides una imagen o un carrusel con tus fotos, recibe también las fotos que eliges para ello, para escribir textos sobre lo que se ve; ElevenLabs recibe el texto del guion, para crear la voz de los videos; y fal.ai, con modelos de otras empresas, recibe la descripción de la imagen que quieres crear, escrita por ti o, en las imágenes y carruseles con imágenes de IA, por Claude a partir de tu tema. No les enviamos el nombre ni el correo de tu cuenta, las demás imágenes que subes, tus métricas ni ningún dato obtenido de Meta, Google o TikTok. Por eso, no escribas datos personales en los temas ni en las descripciones, y en tu marca pon solo datos de contacto que quieras publicar.',
        },
        {
          en: 'If you create your own voice, and only with your express authorization, we send your recording to ElevenLabs, in the United States, which creates the voice with it and keeps it so that your reels can use it. We do not send it your name or your email, and we do not use your voice for anything else. No other user can see it or use it. ElevenLabs processes it under its own privacy policy.',
          es: 'Si creas tu propia voz, y solo con tu autorización expresa, enviamos tu grabación a ElevenLabs, en Estados Unidos, que crea la voz con ella y la conserva para que tus reels puedan usarla. No le enviamos tu nombre ni tu correo, y no usamos tu voz para nada más. Ningún otro usuario puede verla ni usarla. ElevenLabs la trata según su propia política de privacidad.',
        },
        {
          en: 'The videos of the Factory may be produced on the servers of Amazon Web Services (AWS), in the United States. When you ask for a video, AWS receives what appears and is heard in it: the texts, the voice, the music and, if you use them, your logo and the images you uploaded. We do not send it the name or the email of your account, or any data obtained from Meta, Google or TikTok. Those files are not public, and we delete them from AWS, together with the video, as soon as it is finished and saved on our server; if any were left, they are deleted automatically within two days. AWS also keeps technical logs of the process for up to 14 days.',
          es: 'Los videos de la Fábrica pueden producirse en servidores de Amazon Web Services (AWS), en Estados Unidos. Cuando pides un video, AWS recibe lo que se ve y se oye en él: los textos, la voz, la música y, si los usas, tu logo y las imágenes que subiste. No le enviamos el nombre ni el correo de tu cuenta, ni ningún dato obtenido de Meta, Google o TikTok. Esos archivos no son públicos, y los borramos de AWS, junto con el video, en cuanto este queda terminado y guardado en nuestro servidor; si alguno quedara, se borra automáticamente en un plazo de dos días. AWS también guarda registros técnicos del proceso hasta por 14 días.',
        },
        {
          en: 'The form to create an account uses Cloudflare Turnstile to check that you are a person and not a program. Cloudflare receives your IP address and technical data of your browser, only on that form, and we do not send it your name or your email. It handles them according to its own privacy policy.',
          es: 'El formulario para crear una cuenta usa Cloudflare Turnstile para comprobar que eres una persona y no un programa. Cloudflare recibe tu dirección IP y datos técnicos de tu navegador, solo en ese formulario, y no le enviamos tu nombre ni tu correo. Los trata según su propia política de privacidad.',
        },
        {
          en: 'Payments are processed by Wompi, a payment gateway in Colombia. When you buy a pack we send it your email, the amount and the reference of the purchase, and you give it the details of the payment on its own page. Wompi processes them under its own privacy policy and tells us whether the payment was approved.',
          es: 'Los pagos los procesa Wompi, una pasarela de pagos de Colombia. Cuando compras un paquete le enviamos tu correo, el valor y la referencia de la compra, y tú le das los datos del pago en su propia página. Wompi los trata según su propia política de privacidad y nos informa si el pago se aprobó.',
        },
        {
          en: 'Posts are carried out by n8n, an automation tool installed on our own servers. n8n may send its manufacturer, n8n GmbH (Germany), technical usage data about the tool, such as the installed version or which functions are used, in order to improve its product. That data does not include your content, your metrics or your credentials.',
          es: 'Las publicaciones las ejecuta n8n, una herramienta de automatización instalada en nuestros propios servidores. n8n puede enviar a su fabricante, n8n GmbH (Alemania), datos técnicos de uso de la herramienta, como la versión instalada o qué funciones se usan, con el fin de mejorar su producto. Esos datos no incluyen tu contenido, tus métricas ni tus credenciales.',
        },
        {
          en: 'The controller manages the user accounts (name, email, status and registration date). The application does not show them the content or the metrics of other users.',
          es: 'El responsable administra las cuentas de usuario (nombre, correo, estado y fecha de registro). La aplicación no le muestra el contenido ni las métricas de otros usuarios.',
        },
        {
          en: 'We do not share data with any other third party, except when required by a competent authority in accordance with the law.',
          es: 'No compartimos datos con ningún otro tercero, salvo cuando lo exija una autoridad competente conforme a la ley.',
        },
      ],
      links: [
        { label: { en: 'Anthropic privacy', es: 'Privacidad de Anthropic' }, href: 'https://www.anthropic.com/legal/privacy' },
        { label: { en: 'ElevenLabs privacy', es: 'Privacidad de ElevenLabs' }, href: 'https://elevenlabs.io/privacy-policy' },
        { label: { en: 'fal.ai privacy', es: 'Privacidad de fal.ai' }, href: 'https://fal.ai/legal/privacy-policy' },
        { label: { en: 'AWS privacy', es: 'Privacidad de AWS' }, href: 'https://aws.amazon.com/privacy/' },
        { label: { en: 'Cloudflare Turnstile privacy', es: 'Privacidad de Cloudflare Turnstile' }, href: 'https://www.cloudflare.com/turnstile-privacy-policy/' },
        { label: 'Wompi', href: 'https://wompi.com/' },
      ],
    },
    {
      id: 'transfers',
      heading: { en: '8. International transfer', es: '8. Transferencia internacional' },
      paragraphs: [
        {
          en: 'Meta, Google and TikTok process the data on servers located outside Colombia, mainly in the United States, as do Resend and the providers of the Factory (Anthropic, ElevenLabs, fal.ai and AWS). Cloudflare may also store the backups outside Colombia, and n8n GmbH processes its data in the European Union. By connecting your accounts, or by using the Factory, you authorize that transfer, which is necessary to publish on those platforms or create what you ask for, and which is governed by their own privacy policies.',
          es: 'Meta, Google y TikTok tratan los datos en servidores ubicados fuera de Colombia, principalmente en Estados Unidos, igual que Resend y que los proveedores de la Fábrica (Anthropic, ElevenLabs, fal.ai y AWS). Cloudflare puede guardar las copias de seguridad también fuera de Colombia, y n8n GmbH trata sus datos en la Unión Europea. Al conectar tus cuentas, o al usar la Fábrica, autorizas esa transferencia, que es necesaria para publicar en esas plataformas o crear lo que pides, y que se rige por sus propias políticas de privacidad.',
        },
      ],
    },
    {
      id: 'retention',
      heading: { en: '9. Retention', es: '9. Conservación' },
      items: [
        {
          en: 'The data of your account is kept while you have it and is deleted when you delete it or ask for it to be closed.',
          es: 'Los datos de tu cuenta se conservan mientras la tengas y se eliminan cuando la eliminas o pides cerrarla.',
        },
        {
          en: 'If you ask for an account and do not confirm your email, your name and email are deleted after 7 days.',
          es: 'Si pides una cuenta y no confirmas tu correo, tu nombre y tu correo se eliminan a los 7 días.',
        },
        {
          en: 'The image and video files of a post are kept for 7 days after it is published on all its networks and are then deleted; until then, a post that failed keeps them so it can be retried. A small preview image stays in its place.',
          es: 'Los archivos de imagen y video de una publicación se conservan 7 días después de publicarse en todas sus redes y después se eliminan; mientras tanto, una publicación que falló los conserva para poder reintentarla. En su lugar queda una pequeña imagen de vista previa.',
        },
        {
          en: 'The texts, the publishing records, the preview image and the metrics are kept for up to 1 year from the date of publication and are then deleted.',
          es: 'Los textos, los registros de publicación, la imagen de vista previa y las métricas se conservan hasta 1 año desde la fecha de publicación y después se eliminan.',
        },
        {
          en: 'Factory: each finished video is kept for 30 days and then deleted. Topics, scripts and voices are kept until you delete the reel; images with text and carousels, until you delete them, as are the images you upload. The details of your brand are kept until you delete them (the logo, like the other images you upload), and the topics we suggest to you while you have the account. Everything is deleted with your account. What you save in Posts follows the retention period of the posts. For images created with artificial intelligence we also store the date, the model and the cost of each one, to control the monthly quota, while you have the account.',
          es: 'Fábrica: cada video terminado se conserva 30 días y después se elimina. Los temas, guiones y voces se conservan hasta que eliminas el reel; las imágenes con texto y los carruseles, hasta que los eliminas, igual que las imágenes que subes. Los datos de tu marca se conservan hasta que los borras (el logo, igual que las demás imágenes que subes), y los temas que te sugerimos, mientras tengas la cuenta. Todo se elimina con tu cuenta. Lo que guardas en Publicaciones sigue el plazo de las publicaciones. De las imágenes creadas con inteligencia artificial guardamos también la fecha, el modelo y el costo de cada una, para controlar el cupo mensual, mientras tengas la cuenta.',
        },
        {
          en: 'Your voice: we do not store the recording on our server; it is only used to create the voice. The voice and its sample are kept until you delete them in Voices or delete your account; then we delete the sample and ask ElevenLabs to delete the voice, and if that fails we try again every day. The reels you already made with it are kept until you delete them.',
          es: 'Tu voz: no guardamos la grabación en nuestro servidor; solo se usa para crear la voz. La voz y su muestra se conservan hasta que las eliminas en Voces o eliminas tu cuenta; entonces borramos la muestra y pedimos a ElevenLabs que borre la voz, y si falla lo intentamos de nuevo cada día. Los reels que ya hiciste con ella se conservan hasta que los eliminas.',
        },
        {
          en: 'Credits: the balance, the movements and the codes you redeemed are kept while you have the account, and are deleted with it. Unused credits expire 12 months after being received.',
          es: 'Créditos: el saldo, los movimientos y los códigos que canjeaste se conservan mientras tengas la cuenta y se eliminan con ella. Los créditos que no se usan vencen 12 meses después de recibirlos.',
        },
        {
          en: 'Purchases: the record of each payment is kept for as long as accounting and tax rules require. If you delete your account, it stays without your name, your email or any link to your user, with only the reference and transaction number, the pack, the amount, the payment method, the date and the status.',
          es: 'Compras: el registro de cada pago se conserva durante el plazo que exigen las normas contables y tributarias. Si eliminas tu cuenta, queda sin tu nombre, tu correo ni relación con tu usuario: solo con la referencia y el número de transacción, el paquete, el valor, el medio de pago, la fecha y el estado.',
        },
        {
          en: 'Access tokens are kept while the account is connected and are deleted when you disconnect it or revoke the access from the platform.',
          es: 'Los tokens de acceso se conservan mientras la cuenta esté conectada y se eliminan al desconectarla o al revocar el acceso desde la plataforma.',
        },
        {
          en: 'Support: what you send us is not stored in the application. It reaches our mailbox by email, hosted by Google (Gmail), and stays there until we delete it or you ask us to delete it.',
          es: 'Soporte: lo que nos envías no se guarda en la aplicación. Llega por correo a nuestro buzón, alojado en Google (Gmail), y queda allí hasta que lo borremos o nos pidas borrarlo.',
        },
        {
          en: 'Opinions: they are kept while you have the account and are deleted with it. Low ratings also reach our mailbox by email, like the messages from Support.',
          es: 'Opiniones: se conservan mientras tengas la cuenta y se eliminan con ella. Las calificaciones bajas también llegan por correo a nuestro buzón, igual que los mensajes de Soporte.',
        },
        {
          en: 'Backups: every day we store on Cloudflare a private copy of the database and of the automation tool. It does not include your image, voice and video files. Each copy is deleted after 30 days, so the data you delete may remain in them until then. They are only used to recover the service if there is a failure.',
          es: 'Copias de seguridad: cada día guardamos en Cloudflare una copia privada de la base de datos y de la herramienta de automatización. No incluye tus archivos de imagen, voz y video. Cada copia se elimina a los 30 días, así que los datos que borres pueden seguir en ellas hasta ese plazo. Solo se usan para recuperar el servicio si hay un fallo.',
        },
        {
          en: 'You can ask for early deletion at any time (see section 11).',
          es: 'Puedes pedir la eliminación anticipada en cualquier momento (ver la sección 11).',
        },
      ],
    },
    {
      id: 'security',
      heading: { en: '10. Security', es: '10. Seguridad' },
      paragraphs: [
        {
          en: 'The application is hosted on servers controlled by the person responsible for it. No system is infallible, but we apply these reasonable measures to protect the data:',
          es: 'La aplicación se aloja en servidores controlados por su responsable. Ningún sistema es infalible, pero aplicamos estas medidas razonables para proteger los datos:',
        },
      ],
      items: [
        {
          en: 'Encryption in transit: all connections are encrypted with HTTPS (TLS).',
          es: 'Cifrado en tránsito: todas las conexiones viajan cifradas con HTTPS (TLS).',
        },
        {
          en: 'Encryption of credentials: the access tokens of your Facebook, Instagram, YouTube and TikTok accounts are stored encrypted, and the passwords of the users are stored irreversibly encrypted.',
          es: 'Cifrado de credenciales: los tokens de acceso a tus cuentas de Facebook, Instagram, YouTube y TikTok se guardan cifrados, y las contraseñas de los usuarios se guardan cifradas de forma irreversible.',
        },
        {
          en: 'Access control: each user logs in with their email and password, or with Google, and only sees their own content and metrics. The database and the internal services are not accessible from the internet, only from the server itself, and the administration of the server and the deployments are done with SSH keys.',
          es: 'Control de acceso: cada usuario entra con su correo y su contraseña, o con Google, y solo ve su propio contenido y sus métricas. La base de datos y los servicios internos no son accesibles desde internet, solo desde el propio servidor, y la administración del servidor y los despliegues se hacen con llaves SSH.',
        },
        {
          en: 'Files: the ones the platforms must download are served at random addresses that are impossible to guess in practice, and they stop being available when they are deleted (7 days after being published, or before if you delete the post).',
          es: 'Archivos: los que deben descargar las plataformas se sirven en direcciones aleatorias imposibles de adivinar en la práctica y dejan de estar disponibles cuando se eliminan (7 días después de publicarse, o antes si eliminas la publicación).',
        },
        {
          en: 'Secrets: the credentials of the platforms are stored as encrypted secrets and are never published or shared.',
          es: 'Secretos: las credenciales de las plataformas se guardan como secretos cifrados y nunca se publican ni se comparten.',
        },
      ],
    },
    {
      id: 'data-deletion',
      heading: { en: '11. How to delete your data', es: '11. Cómo eliminar tus datos' },
      paragraphs: [
        {
          en: 'You can delete your account yourself in the “Accounts” section of the application, with “Delete my account”: your user, your content (the Factory’s too), your metrics and the tokens are deleted immediately, and the access of the application to your Google, Meta and TikTok accounts is revoked. The backups that contain them are deleted within 30 days at most. What was already published stays on each platform, and the records of your purchases are kept without your data (see section 9).',
          es: `Puedes eliminar tu cuenta tú mismo en la sección «Cuentas» de la aplicación, con «Eliminar mi cuenta»: se borran en el momento tu usuario, tu contenido (también el de la Fábrica), tus métricas y los tokens, y se revoca el acceso de la aplicación a tus cuentas de Google, Meta y TikTok. Las copias de seguridad que los contengan se eliminan en un máximo de 30 días. Lo que ya se publicó sigue en cada plataforma, y los registros de tus compras se conservan sin tus datos (ver la sección 9).`,
        },
        {
          en: `If you cannot log in, write to ${legalEmail} with the subject “Data deletion” from the email of your account, or indicate the connected account. We will delete your account, the content, the metrics and the associated tokens, and we will confirm it by email within 15 business days at most.`,
          es: `Si no puedes entrar, escribe a ${legalEmail} con el asunto «Eliminación de datos» desde el correo de tu cuenta, o indica la cuenta conectada. Eliminaremos tu cuenta, el contenido, las métricas y los tokens asociados, y te confirmaremos por correo en un plazo máximo de 15 días hábiles.`,
        },
        {
          en: 'You can disconnect your Facebook, Instagram, YouTube and TikTok accounts whenever you want from the “Accounts” section of the application: their tokens are deleted at that moment and the access is revoked at Google, TikTok or Meta (Facebook and Instagram share the access, which is revoked when both are disconnected). You can also remove the access directly from each platform: on Facebook, from Settings > Business integrations (or Apps and websites); on Google, from the permissions page of your account; and on TikTok, from Settings and privacy > Security > Apps and services. Once the access is revoked, the application can no longer publish or read data from that account.',
          es: 'Puedes desconectar tus cuentas de Facebook, Instagram, YouTube y TikTok cuando quieras desde la sección «Cuentas» de la aplicación: sus tokens se eliminan en ese momento y se revoca el acceso en Google, TikTok o Meta (Facebook e Instagram comparten el acceso, que se revoca al desconectar las dos). También puedes quitar el acceso directamente desde cada plataforma: en Facebook, desde Configuración > Integraciones comerciales (o Apps y sitios web); en Google, desde la página de permisos de tu cuenta; y en TikTok, desde Configuración y privacidad > Seguridad > Apps y servicios. Al revocar el acceso, la aplicación deja de poder publicar o leer datos de esa cuenta.',
        },
      ],
    },
    {
      id: 'rights',
      heading: { en: '12. Your rights', es: '12. Tus derechos' },
      paragraphs: [
        {
          en: 'As the owner of the data you have the right to know, update and rectify your data; request proof of the authorization you gave; be informed about the use given to it; revoke the authorization or ask for the data to be deleted; access it free of charge; and file complaints with the Superintendence of Industry and Commerce (SIC). If you are in the European Union you also have the right to portability, to object to or restrict the processing and to lodge a complaint with your supervisory authority.',
          es: 'Como titular de los datos tienes derecho a conocer, actualizar y rectificar tus datos; solicitar prueba de la autorización que diste; ser informado sobre el uso que se les da; revocar la autorización o pedir que se eliminen; acceder a ellos gratis; y presentar quejas ante la Superintendencia de Industria y Comercio (SIC). Si estás en la Unión Europea también tienes derecho a la portabilidad, a oponerte al tratamiento o limitarlo y a reclamar ante tu autoridad de control.',
        },
        {
          en: `To exercise them, write to ${legalEmail} or call ${legalPhone}. Inquiries are answered within 10 business days at most and claims within 15 business days at most, in accordance with Law 1581 of 2012.`,
          es: `Para ejercerlos escribe a ${legalEmail} o llama al ${legalPhone}. Las consultas se responden en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles, según la Ley 1581 de 2012.`,
        },
      ],
    },
    {
      id: 'minors',
      heading: { en: '13. Minors', es: '13. Menores de edad' },
      paragraphs: [
        {
          en: `${legalApp} is not aimed at people under 18 years old and does not knowingly process data of minors.`,
          es: `${legalApp} no está dirigido a menores de 18 años y no trata a sabiendas datos de menores.`,
        },
      ],
    },
    {
      id: 'changes',
      heading: { en: '14. Changes to this policy', es: '14. Cambios en esta política' },
      paragraphs: [
        {
          en: 'If this policy changes, we will publish the new version on this same page with its update date. If the change is important, we will notify users with connected accounts by email.',
          es: 'Si esta política cambia, publicaremos la nueva versión en esta misma página con su fecha de actualización. Si el cambio es importante, avisaremos por correo a los usuarios con cuentas conectadas.',
        },
      ],
    },
    {
      id: 'contact',
      heading: { en: '15. Contact', es: '15. Contacto' },
      paragraphs: [`${legalOwner}, ${legalAddress}.`],
      links: [
        { label: legalEmail, href: `mailto:${legalEmail}` },
        { label: legalPhone, href: 'tel:+576044222567' },
        { label: { en: 'Terms of service', es: 'Términos de servicio' }, href: '/terms' },
      ],
    },
  ],
};
