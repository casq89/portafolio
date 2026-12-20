// Home page of the Publisher app (/): what it does and links to its legal documents.
// The copy is in Spanish on purpose: it is the language of the app.
import { legalApp, legalEmail, legalOwner } from './legal';

export interface PublisherNetwork {
  name: string;
  accepts: string;
}

export interface PublisherLink {
  label: string;
  to: string;
}

export const publisher = {
  name: legalApp,
  description:
    'Programa tu contenido una vez y publícalo automáticamente en Instagram, Facebook, YouTube y TikTok.',
  intro: [
    `${legalApp} es una herramienta para creadores de contenido desarrollada por ${legalOwner}. Subes las imágenes o el video que creaste, escribes el texto, eliges las redes y la fecha, y la aplicación lo publica a la hora indicada a través de las API oficiales de cada plataforma.`,
    'También reúne las métricas de cada publicación (reacciones, comentarios, compartidos y visualizaciones) para ver en un solo lugar cómo le va al contenido.',
  ],
  steps: [
    'Conecta tus cuentas de Meta, Google y TikTok y autoriza los permisos que cada plataforma te muestra.',
    'Sube el archivo, escribe el texto y elige las redes, la fecha y la hora.',
    'La aplicación publica a la hora programada y te muestra el estado de cada red: programada, publicando, publicada o error.',
    'Revisa las métricas de lo publicado y reintenta lo que haya fallado.',
  ],
  networks: [
    { name: 'Instagram', accepts: 'Imagen, carrusel o video (Reel) en una cuenta profesional.' },
    { name: 'Facebook', accepts: 'Una o varias imágenes, video o solo texto en tu página.' },
    { name: 'YouTube', accepts: 'Video con título, etiquetas y privacidad.' },
    { name: 'TikTok', accepts: 'Video con la privacidad e interacciones que elijas.' },
  ] satisfies PublisherNetwork[],
  dataNote: `${legalApp} solo usa tus datos para crear y publicar lo que pides y mostrarte sus métricas. No los vende ni los comparte con terceros para publicidad. Puedes desconectar tus cuentas y pedir que se borren tus datos en cualquier momento escribiendo a ${legalEmail}.`,
  disclaimer: `Instagram, Facebook, YouTube y TikTok son marcas de sus respectivos dueños. ${legalApp} no está afiliado a esas empresas, ni patrocinado o respaldado por ellas.`,
  links: [
    { label: 'Política de privacidad', to: '/privacy' },
    { label: 'Términos de servicio', to: '/terms' },
    { label: 'Cómo eliminar tus datos', to: '/privacy#data-deletion' },
  ] satisfies PublisherLink[],
};
