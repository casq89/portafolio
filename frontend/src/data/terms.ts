import type { Localized } from '../i18n';
import { legalAddress, legalApp, legalEmail, legalOwner, legalPhone, legalUpdatedAt, type LegalDocument } from './legal';

export const terms: Localized<LegalDocument> = {
  path: '~/terms',
  title: { en: `${legalApp} Terms of Service`, es: `Términos de servicio de ${legalApp}` },
  description: {
    en: `The conditions for using ${legalApp}, the tool to schedule posts on social networks.`,
    es: `Las condiciones para usar ${legalApp}, la herramienta para programar publicaciones en redes sociales.`,
  },
  updatedAt: legalUpdatedAt,
  sections: [
    {
      heading: { en: '1. Acceptance', es: '1. Aceptación' },
      paragraphs: [
        {
          en: `These terms govern the use of ${legalApp}, an application operated by ${legalOwner}, domiciled at ${legalAddress}. By using the application or connecting an account to it you accept these terms and the Privacy Policy. If you do not agree, do not use it.`,
          es: `Estos términos regulan el uso de ${legalApp}, una aplicación operada por ${legalOwner}, con domicilio en ${legalAddress}. Al usar la aplicación o conectar una cuenta a ella aceptas estos términos y la Política de privacidad. Si no estás de acuerdo, no la uses.`,
        },
      ],
    },
    {
      heading: { en: '2. Description of the service', es: '2. Descripción del servicio' },
      paragraphs: [
        {
          en: `${legalApp} lets you upload your own content, schedule it and publish it automatically on Instagram, Facebook, YouTube and TikTok through their official APIs, and check the metrics of those posts. Some accounts also have the “Factory”, which creates short videos, images with text and carousels from a topic with the help of artificial intelligence.`,
          es: `${legalApp} permite subir contenido propio, programarlo y publicarlo automáticamente en Instagram, Facebook, YouTube y TikTok a través de sus API oficiales, y consultar las métricas de esas publicaciones. Algunas cuentas tienen además la «Fábrica», que crea videos cortos, imágenes con texto y carruseles a partir de un tema con ayuda de inteligencia artificial.`,
        },
      ],
    },
    {
      heading: { en: '3. Access', es: '3. Acceso' },
      paragraphs: [
        {
          en: 'To use the application you need a personal account with your email and a password, or with your Google account, which you may not share. You create it yourself, by confirming your email or with Google, when sign-up is open, or by invitation from the person responsible for the application. We may limit how many accounts are created each day or close sign-up, and each person may only have one account. You must be over 18 years old and keep your credentials secret. You are responsible for what is done with your access.',
          es: 'Para usar la aplicación necesitas una cuenta personal con tu correo y una contraseña, o con tu cuenta de Google, que no puedes compartir. La creas tú, confirmando tu correo o con Google, cuando el registro está abierto, o por invitación del responsable de la aplicación. Podemos limitar cuántas cuentas se crean al día o cerrar el registro, y cada persona solo puede tener una cuenta. Debes ser mayor de 18 años y mantener tus credenciales en secreto. Eres responsable de lo que se haga con tu acceso.',
        },
        {
          en: 'Each account has limited space for its files, shown in the “Prices” section. When it is full, the application tells you and you cannot upload or create more files until you delete some; what you already scheduled is still published.',
          es: 'Cada cuenta tiene un espacio limitado para sus archivos, que se muestra en la sección «Precios». Cuando se llena, la aplicación te avisa y no puedes subir ni crear más archivos hasta que elimines algunos; lo que ya programaste se publica igual.',
        },
      ],
    },
    {
      heading: { en: '4. Third-party accounts', es: '4. Cuentas de terceros' },
      paragraphs: [
        {
          en: 'To publish, you must connect your Meta, Google and TikTok accounts and authorize the permissions each platform shows you. You may only connect accounts that belong to you or that you are authorized to manage. When using them through the application you must also comply with the terms and rules of each platform.',
          es: 'Para publicar debes conectar tus cuentas de Meta, Google y TikTok y autorizar los permisos que cada plataforma te muestra. Solo puedes conectar cuentas que te pertenezcan o que estés autorizado a administrar. Al usarlas a través de la aplicación debes cumplir también los términos y las normas de cada plataforma.',
        },
      ],
      links: [
        { label: { en: 'Meta Terms', es: 'Condiciones de Meta' }, href: 'https://www.facebook.com/terms' },
        { label: { en: 'Instagram Terms of Use', es: 'Condiciones de uso de Instagram' }, href: 'https://help.instagram.com/581066165581870' },
        { label: { en: 'YouTube Terms of Service', es: 'Términos de Servicio de YouTube' }, href: 'https://www.youtube.com/t/terms' },
        { label: { en: 'TikTok Terms of Service', es: 'Términos de servicio de TikTok' }, href: 'https://www.tiktok.com/legal/terms-of-service' },
      ],
    },
    {
      heading: { en: '5. Your content', es: '5. Tu contenido' },
      paragraphs: [
        {
          en: 'You keep all the rights to the content you upload. You only give us the limited permission needed to store, process and publish it according to your instructions, and that permission ends when you delete it.',
          es: 'Conservas todos los derechos sobre el contenido que subes. Solo nos das el permiso limitado que hace falta para almacenarlo, procesarlo y publicarlo según tus instrucciones, y ese permiso termina cuando lo eliminas.',
        },
        {
          en: 'You are solely responsible for your content: you must hold the rights to images, music and videos, and comply with the law and the rules of each platform, including the obligation to disclose commercial or sponsored content where applicable.',
          es: 'Eres el único responsable de tu contenido: debes tener los derechos sobre imágenes, música y videos, y cumplir la ley y las normas de cada plataforma, incluida la obligación de declarar el contenido comercial o patrocinado cuando corresponda.',
        },
      ],
    },
    {
      heading: {
        en: '6. Factory and content created with artificial intelligence',
        es: '6. Fábrica y contenido creado con inteligencia artificial',
      },
      paragraphs: [
        {
          en: 'The Factory uses third-party artificial intelligence models (Anthropic, ElevenLabs and fal.ai) to suggest topics and create scripts, texts, voices and images, and its own library of drawings and music. By using it you also accept the following:',
          es: 'La Fábrica usa modelos de inteligencia artificial de terceros (Anthropic, ElevenLabs y fal.ai) para sugerir temas y crear guiones, textos, voces e imágenes, y una biblioteca de dibujos y música propia. Al usarla aceptas también esto:',
        },
      ],
      items: [
        {
          en: 'Artificial intelligence makes mistakes. Scripts and texts may include sources to help you, but you must review the facts, images and videos before publishing them. What you publish is your responsibility.',
          es: 'La inteligencia artificial se equivoca. Los guiones y los textos pueden incluir fuentes para ayudarte, pero debes revisar los datos, las imágenes y los videos antes de publicarlos. Lo que publicas es responsabilidad tuya.',
        },
        {
          en: 'You may publish the videos, images and carousels you create, including for commercial purposes. Other users may obtain similar results, and we do not guarantee that a result is unique or that it can be registered as a work.',
          es: 'Puedes publicar los videos, las imágenes y los carruseles que creas, también con fines comerciales. Otros usuarios pueden obtener resultados parecidos, y no garantizamos que un resultado sea único ni que se pueda registrar como obra.',
        },
        {
          en: 'The drawings, music and voices may only be used within the videos, images and carousels you create: you may not extract them to sell or distribute them separately, nor remove marks or data that indicate their origin.',
          es: 'Los dibujos, la música y las voces solo se pueden usar dentro de los videos, las imágenes y los carruseles que creas: no puedes extraerlos para venderlos o distribuirlos por separado, ni quitarles marcas o datos que indiquen su origen.',
        },
        {
          en: 'You may only upload images that are yours or that you have permission to use, including from the people who appear in them.',
          es: 'Solo puedes subir imágenes que sean tuyas o que tengas permiso para usar, también de las personas que aparecen en ellas.',
        },
        {
          en: 'You may only create a voice from your own: it is forbidden to upload the voice of another person, even with their permission, or that of a minor. If we learn of it, we may delete the voice and suspend the account.',
          es: 'Solo puedes crear una voz a partir de la tuya: está prohibido subir la voz de otra persona, aunque tengas su permiso, o la de un menor de edad. Si nos enteramos, podemos eliminar la voz y suspender la cuenta.',
        },
        {
          en: 'You may not create sexual, violent or hateful content, nor portray a real person as saying or doing something they did not say or do, nor use the results to deceive or to train artificial intelligence models.',
          es: 'No puedes crear contenido sexual, violento o de odio, ni hacer pasar a una persona real por algo que no dijo o no hizo, ni usar los resultados para engañar o para entrenar modelos de inteligencia artificial.',
        },
        {
          en: 'You must state that the content was made with artificial intelligence when the law or the network where you publish it requires it.',
          es: 'Debes indicar que el contenido está hecho con inteligencia artificial cuando la ley o la red donde lo publicas lo exija.',
        },
        {
          en: 'You must also comply with the usage rules of these providers. The Factory may have limits, such as a number of images per month, and may change or stop being offered if their services change.',
          es: 'También debes cumplir las normas de uso de estos proveedores. La Fábrica puede tener límites, como un número de imágenes al mes, y puede cambiar o dejar de ofrecerse si cambian sus servicios.',
        },
        {
          en: 'Finished videos are deleted from the Factory after 30 days. Download them if you want to keep them: in Posts, files are deleted 7 days after being published. Images and carousels are kept until you delete them.',
          es: 'Los videos terminados se eliminan de la Fábrica a los 30 días. Descárgalos si quieres conservarlos: en Publicaciones los archivos se eliminan 7 días después de publicarse. Las imágenes y los carruseles se conservan hasta que los eliminas.',
        },
      ],
      links: [
        { label: { en: 'Anthropic Usage Policy', es: 'Política de uso de Anthropic' }, href: 'https://www.anthropic.com/legal/aup' },
        { label: { en: 'ElevenLabs Prohibited Use Policy', es: 'Usos prohibidos de ElevenLabs' }, href: 'https://elevenlabs.io/use-policy' },
        { label: { en: 'fal.ai Acceptable Use Policy', es: 'Uso aceptable de fal.ai' }, href: 'https://fal.ai/legal/acceptable-use-policy' },
        { label: { en: 'Recraft Terms (drawings)', es: 'Términos de Recraft (dibujos)' }, href: 'https://www.recraft.ai/legal/terms' },
      ],
    },
    {
      heading: { en: '7. Credits, purchases and promotional codes', es: '7. Créditos, compras y códigos promocionales' },
      paragraphs: [
        {
          en: 'Some actions use credits, which are shown in the application before you use them:',
          es: 'Algunas acciones usan créditos, que la aplicación muestra antes de usarlas:',
        },
      ],
      items: [
        {
          en: 'Each user receives welcome credits once. More credits are obtained by buying a pack in the “Prices” section, when sales are open, or with promotional codes that the person responsible for the application gives out.',
          es: 'Cada usuario recibe una vez unos créditos de bienvenida. Se consiguen más comprando un paquete en la sección «Precios», cuando las ventas estén abiertas, o con códigos promocionales que entrega el responsable de la aplicación.',
        },
        {
          en: 'Each pack is a single payment, without a subscription or automatic charges. The price is shown before you pay; it is charged in Colombian pesos (COP) and the value in dollars is only a reference. The payment is made on the page of Wompi, a payment gateway in Colombia, under its own terms, and the credits are added when Wompi confirms it.',
          es: 'Cada paquete es un solo pago, sin suscripción ni cobros automáticos. El precio se muestra antes de pagar; se cobra en pesos colombianos (COP) y el valor en dólares es solo una referencia. El pago se hace en la página de Wompi, una pasarela de pagos de Colombia, según sus propias condiciones, y los créditos se suman cuando Wompi lo confirma.',
        },
        {
          en: `You may withdraw from a purchase within 5 business days after it, if you have not used the credits of the pack: write to ${legalEmail} and we will return the money, and the credits will be removed from your account. If you were charged by mistake or did not receive your credits, write to us too. This does not limit the withdrawal and payment reversal rights that Colombian law grants consumers.`,
          es: `Puedes retractarte de una compra en los 5 días hábiles siguientes, si no has usado los créditos del paquete: escribe a ${legalEmail} y te devolvemos el dinero, y los créditos se retiran de tu cuenta. Si se te cobró por error o no recibiste tus créditos, escríbenos también. Esto no limita los derechos de retracto y de reversión del pago que la ley colombiana reconoce a los consumidores.`,
        },
        {
          en: 'The Factory charges credits for what it makes with artificial intelligence (scripts, voices, texts and images) when you ask for it. If the step fails, or you delete it before it starts, the credits are returned. What you make by hand is free.',
          es: 'La Fábrica cobra créditos por lo que hace con inteligencia artificial (guiones, voces, textos e imágenes) cuando lo pides. Si el paso falla, o lo eliminas antes de que empiece, los créditos se devuelven. Lo que haces a mano es gratis.',
        },
        {
          en: 'Publishing is free up to a monthly quota of posts, shown in the “Accounts” section; beyond it, each post uses 1 credit. A post that is deleted after being scheduled does not return its credit.',
          es: 'Publicar es gratis hasta un cupo mensual de publicaciones, que se muestra en la sección «Cuentas»; después, cada publicación usa 1 crédito. Una publicación que se elimina después de programarse no devuelve su crédito.',
        },
        {
          en: 'Credits expire 12 months after being received, and the oldest are used first. Except for the refunds described above, they have no monetary value: they cannot be exchanged for money, transferred to another user or returned when the account is closed.',
          es: 'Los créditos vencen 12 meses después de recibirlos, y se usan primero los más antiguos. Salvo las devoluciones descritas arriba, no tienen valor en dinero: no se cambian por dinero, no se transfieren a otro usuario ni se devuelven al cerrar la cuenta.',
        },
        {
          en: 'A code can be redeemed once per user, before its expiry and while it has uses left. Codes may be deactivated, and the prices in credits and the free quota may change; any change is shown in the application before you use it.',
          es: 'Un código se canjea una vez por usuario, antes de su vencimiento y mientras le queden usos. Los códigos pueden desactivarse, y los precios en créditos y el cupo gratis pueden cambiar; cualquier cambio se muestra en la aplicación antes de usarla.',
        },
      ],
    },
    {
      heading: { en: '8. Acceptable use', es: '8. Uso aceptable' },
      paragraphs: [{ en: 'You may not use the application to:', es: 'No puedes usar la aplicación para:' }],
      items: [
        {
          en: 'Publish content that is illegal, misleading, infringes the rights of third parties or incites hatred or violence.',
          es: 'Publicar contenido ilegal, engañoso, que infrinja derechos de terceros o que incite al odio o a la violencia.',
        },
        {
          en: 'Send spam or publish in a mass or automated way against the rules of the platforms.',
          es: 'Enviar spam o publicar de forma masiva o automatizada en contra de las normas de las plataformas.',
        },
        {
          en: 'Try to circumvent the limits of the APIs, access other people’s accounts or damage the operation of the service.',
          es: 'Intentar eludir los límites de las API, acceder a cuentas ajenas o dañar el funcionamiento del servicio.',
        },
      ],
    },
    {
      heading: { en: '9. Availability', es: '9. Disponibilidad' },
      paragraphs: [
        {
          en: 'The service is offered “as is” and subject to availability. It depends on third-party APIs, their quotas and their changes, so a post may be delayed, fail or have to be retried. We do not guarantee that the service will work without interruptions or errors.',
          es: 'El servicio se ofrece «tal cual» y según disponibilidad. Depende de las API de terceros, de sus cuotas y de sus cambios, por lo que una publicación puede retrasarse, fallar o tener que reintentarse. No garantizamos que el servicio funcione sin interrupciones ni errores.',
        },
      ],
    },
    {
      heading: { en: '10. Limitation of liability', es: '10. Limitación de responsabilidad' },
      paragraphs: [
        {
          en: 'To the extent permitted by law, the person responsible for the application is not liable for indirect damages, or for loss of data, audience or income arising from the use of the application, from failed or delayed posts, or from decisions the platforms make about your accounts or your content. Nothing in these terms limits the rights that Colombian law grants you and that cannot be waived.',
          es: 'En la medida en que lo permita la ley, el responsable no responde por daños indirectos, pérdida de datos, de audiencia o de ingresos derivados del uso de la aplicación, de publicaciones fallidas o retrasadas, ni de decisiones que tomen las plataformas sobre tus cuentas o tu contenido. Nada en estos términos limita los derechos que la ley colombiana te reconoce y que no pueden renunciarse.',
        },
      ],
    },
    {
      heading: { en: '11. Intellectual property and trademarks', es: '11. Propiedad intelectual y marcas' },
      paragraphs: [
        {
          en: `The code and design of ${legalApp} belong to the person responsible for it. Instagram, Facebook, YouTube and TikTok are trademarks of their respective owners. ${legalApp} is not affiliated with, sponsored by or endorsed by those companies.`,
          es: `El código y el diseño de ${legalApp} pertenecen a su responsable. Instagram, Facebook, YouTube y TikTok son marcas de sus respectivos dueños. ${legalApp} no está afiliado a esas empresas, ni patrocinado o respaldado por ellas.`,
        },
      ],
    },
    {
      heading: { en: '12. Suspension and termination', es: '12. Suspensión y terminación' },
      paragraphs: [
        {
          en: 'You may stop using the application and disconnect your accounts at any time. We may suspend or close access if these terms are breached or if a platform requires it. On termination, your data is deleted in accordance with the Privacy Policy.',
          es: 'Puedes dejar de usar la aplicación y desconectar tus cuentas en cualquier momento. Podemos suspender o cerrar el acceso si se incumplen estos términos o si una plataforma lo exige. Al terminar, tus datos se eliminan según la Política de privacidad.',
        },
      ],
    },
    {
      heading: { en: '13. Changes', es: '13. Cambios' },
      paragraphs: [
        {
          en: 'We may update these terms. The current version will always be on this page with its update date, and continuing to use the application after a change implies accepting it.',
          es: 'Podemos actualizar estos términos. La versión vigente siempre estará en esta página con su fecha de actualización, y seguir usando la aplicación después de un cambio implica aceptarlo.',
        },
      ],
    },
    {
      heading: { en: '14. Governing law', es: '14. Ley aplicable' },
      paragraphs: [
        {
          en: 'These terms are governed by the laws of the Republic of Colombia. Any dispute will be submitted to the competent courts of Envigado, Antioquia (Colombia).',
          es: 'Estos términos se rigen por las leyes de la República de Colombia. Cualquier controversia se someterá a los jueces competentes de Envigado, Antioquia (Colombia).',
        },
      ],
    },
    {
      heading: { en: '15. Contact', es: '15. Contacto' },
      paragraphs: [`${legalOwner}, ${legalAddress}.`],
      links: [
        { label: legalEmail, href: `mailto:${legalEmail}` },
        { label: legalPhone, href: 'tel:+576044222567' },
        { label: { en: 'Privacy policy', es: 'Política de privacidad' }, href: '/privacy' },
      ],
    },
  ],
};
