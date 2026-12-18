import { legalAddress, legalApp, legalEmail, legalOwner, legalPhone, legalUpdatedAt, type LegalDocument } from './legal';

export const terms: LegalDocument = {
  path: '~/terms',
  title: `Términos de servicio de ${legalApp}`,
  description: `Las condiciones para usar ${legalApp}, la herramienta para programar publicaciones en redes sociales.`,
  updatedAt: legalUpdatedAt,
  sections: [
    {
      heading: '1. Aceptación',
      paragraphs: [
        `Estos términos regulan el uso de ${legalApp}, una aplicación operada por ${legalOwner}, con domicilio en ${legalAddress}. Al usar la aplicación o conectar una cuenta a ella aceptas estos términos y la Política de privacidad. Si no estás de acuerdo, no la uses.`,
      ],
    },
    {
      heading: '2. Descripción del servicio',
      paragraphs: [
        `${legalApp} permite subir contenido propio, programarlo y publicarlo automáticamente en Instagram, Facebook, YouTube y TikTok a través de sus API oficiales, y consultar las métricas de esas publicaciones.`,
      ],
    },
    {
      heading: '3. Acceso',
      paragraphs: [
        'El acceso es por invitación de su responsable, con una cuenta personal de correo y contraseña que no puedes compartir. Debes ser mayor de 18 años y mantener tus credenciales en secreto. Eres responsable de lo que se haga con tu acceso.',
      ],
    },
    {
      heading: '4. Cuentas de terceros',
      paragraphs: [
        'Para publicar debes conectar tus cuentas de Meta, Google y TikTok y autorizar los permisos que cada plataforma te muestra. Solo puedes conectar cuentas que te pertenezcan o que estés autorizado a administrar. Al usarlas a través de la aplicación debes cumplir también los términos y las normas de cada plataforma.',
      ],
      links: [
        { label: 'Condiciones de Meta', href: 'https://www.facebook.com/terms' },
        { label: 'Condiciones de uso de Instagram', href: 'https://help.instagram.com/581066165581870' },
        { label: 'Términos de Servicio de YouTube', href: 'https://www.youtube.com/t/terms' },
        { label: 'Términos de servicio de TikTok', href: 'https://www.tiktok.com/legal/terms-of-service' },
      ],
    },
    {
      heading: '5. Tu contenido',
      paragraphs: [
        'Conservas todos los derechos sobre el contenido que subes. Solo nos das el permiso limitado que hace falta para almacenarlo, procesarlo y publicarlo según tus instrucciones, y ese permiso termina cuando lo eliminas.',
        'Eres el único responsable de tu contenido: debes tener los derechos sobre imágenes, música y videos, y cumplir la ley y las normas de cada plataforma, incluida la obligación de declarar el contenido comercial o patrocinado cuando corresponda.',
      ],
    },
    {
      heading: '6. Uso aceptable',
      paragraphs: ['No puedes usar la aplicación para:'],
      items: [
        'Publicar contenido ilegal, engañoso, que infrinja derechos de terceros o que incite al odio o a la violencia.',
        'Enviar spam o publicar de forma masiva o automatizada en contra de las normas de las plataformas.',
        'Intentar eludir los límites de las API, acceder a cuentas ajenas o dañar el funcionamiento del servicio.',
      ],
    },
    {
      heading: '7. Disponibilidad',
      paragraphs: [
        'El servicio se ofrece «tal cual» y según disponibilidad. Depende de las API de terceros, de sus cuotas y de sus cambios, por lo que una publicación puede retrasarse, fallar o tener que reintentarse. No garantizamos que el servicio funcione sin interrupciones ni errores.',
      ],
    },
    {
      heading: '8. Limitación de responsabilidad',
      paragraphs: [
        'En la medida en que lo permita la ley, el responsable no responde por daños indirectos, pérdida de datos, de audiencia o de ingresos derivados del uso de la aplicación, de publicaciones fallidas o retrasadas, ni de decisiones que tomen las plataformas sobre tus cuentas o tu contenido. Nada en estos términos limita los derechos que la ley colombiana te reconoce y que no pueden renunciarse.',
      ],
    },
    {
      heading: '9. Propiedad intelectual y marcas',
      paragraphs: [
        `El código y el diseño de ${legalApp} pertenecen a su responsable. Instagram, Facebook, YouTube y TikTok son marcas de sus respectivos dueños. ${legalApp} no está afiliado a esas empresas, ni patrocinado o respaldado por ellas.`,
      ],
    },
    {
      heading: '10. Suspensión y terminación',
      paragraphs: [
        'Puedes dejar de usar la aplicación y desconectar tus cuentas en cualquier momento. Podemos suspender o cerrar el acceso si se incumplen estos términos o si una plataforma lo exige. Al terminar, tus datos se eliminan según la Política de privacidad.',
      ],
    },
    {
      heading: '11. Cambios',
      paragraphs: [
        'Podemos actualizar estos términos. La versión vigente siempre estará en esta página con su fecha de actualización, y seguir usando la aplicación después de un cambio implica aceptarlo.',
      ],
    },
    {
      heading: '12. Ley aplicable',
      paragraphs: [
        'Estos términos se rigen por las leyes de la República de Colombia. Cualquier controversia se someterá a los jueces competentes de Envigado, Antioquia (Colombia).',
      ],
    },
    {
      heading: '13. Contacto',
      paragraphs: [`${legalOwner}, ${legalAddress}.`],
      links: [
        { label: legalEmail, href: `mailto:${legalEmail}` },
        { label: legalPhone, href: 'tel:+576044222567' },
        { label: 'Política de privacidad', href: '/privacy' },
      ],
    },
  ],
};
