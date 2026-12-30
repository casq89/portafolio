// Home page of the Publisher app (/): what it does and links to its legal documents.
import accounts from '../assets/publisher/accounts.webp';
import connect from '../assets/publisher/connect.webp';
import intro from '../assets/publisher/intro.webp';
import limits from '../assets/publisher/limits.webp';
import prices from '../assets/publisher/prices.webp';
import type { Localized } from '../i18n';
import { legalApp, legalEmail, legalOwner } from './legal';

export interface PublisherNetwork {
  name: string;
  accepts: string;
}

export interface PublisherLink {
  label: string;
  to: string;
}

/** A tutorial of the YouTube playlist, vertical and in Spanish. The app shows them too (its components/HelpVideo): change both. */
export interface PublisherVideo {
  /** YouTube's id: a new version of a video has another one. */
  id: string;
  title: string;
  seconds: number;
  poster: string;
}

export interface PublisherContent {
  name: string;
  description: string;
  intro: string[];
  videos: PublisherVideo[];
  steps: string[];
  networks: PublisherNetwork[];
  dataNote: string;
  disclaimer: string;
  links: PublisherLink[];
}

/** The app's form, open or closed by its administrator. */
export const signupUrl = 'https://publisher.casq89.com/#/registro';

export const publisher: Localized<PublisherContent> = {
  name: legalApp,
  description:
    {
      en: 'Schedule your content once and publish it automatically on Instagram, Facebook, YouTube and TikTok.',
      es: 'Programa tu contenido una vez y publícalo automáticamente en Instagram, Facebook, YouTube y TikTok.',
    },
  intro: [
    {
      en: `${legalApp} is a tool for content creators developed by ${legalOwner}. You upload the images or the video you created, write the text, choose the networks and the date, and the app publishes it at the set time through the official APIs of each platform.`,
      es: `${legalApp} es una herramienta para creadores de contenido desarrollada por ${legalOwner}. Subes las imágenes o el video que creaste, escribes el texto, eliges las redes y la fecha, y la aplicación lo publica a la hora indicada a través de las API oficiales de cada plataforma.`,
    },
    {
      en: 'It also gathers the metrics of each post (reactions, comments, shares and views) so you can see in one place how your content is doing.',
      es: 'También reúne las métricas de cada publicación (reacciones, comentarios, compartidos y visualizaciones) para ver en un solo lugar cómo le va al contenido.',
    },
  ],
  videos: [
    { id: '42Vp5Kakiag', title: { en: 'What Publisher does', es: 'Qué hace Publisher' }, seconds: 61, poster: intro },
    { id: 'O68Q6IU7cdg', title: { en: 'Which accounts you need', es: 'Qué cuentas necesitas' }, seconds: 57, poster: accounts },
    { id: 'HGxF5CifpZg', title: { en: 'How to connect your networks', es: 'Cómo conectar tus redes' }, seconds: 52, poster: connect },
    { id: 'HPkrULkPexk', title: { en: 'How much to post on each network', es: 'Cuánto publicar en cada red' }, seconds: 58, poster: limits },
    { id: '3LgPglSioyA', title: { en: 'Plans and credits', es: 'Planes y créditos' }, seconds: 62, poster: prices },
  ],
  steps: [
    {
      en: 'Create your free account with your email or with Google. You do not need a card.',
      es: 'Crea tu cuenta gratis con tu correo o con Google. No necesitas tarjeta.',
    },
    {
      en: 'Connect your Meta, Google and TikTok accounts and authorize the permissions each platform shows you.',
      es: 'Conecta tus cuentas de Meta, Google y TikTok y autoriza los permisos que cada plataforma te muestra.',
    },
    {
      en: 'Upload the file, write the text and choose the networks, the date and the time.',
      es: 'Sube el archivo, escribe el texto y elige las redes, la fecha y la hora.',
    },
    {
      en: 'The app publishes at the scheduled time and shows you the status on each network: scheduled, publishing, published or error.',
      es: 'La aplicación publica a la hora programada y te muestra el estado de cada red: programada, publicando, publicada o error.',
    },
    {
      en: 'Check the metrics of what was published and retry whatever failed.',
      es: 'Revisa las métricas de lo publicado y reintenta lo que haya fallado.',
    },
  ],
  networks: [
    { name: 'Instagram', accepts: {
      en: 'Image, carousel or video (Reel) on a professional account.',
      es: 'Imagen, carrusel o video (Reel) en una cuenta profesional.',
    } },
    { name: 'Facebook', accepts: {
      en: 'One or several images, video or text only on your page.',
      es: 'Una o varias imágenes, video o solo texto en tu página.',
    } },
    { name: 'YouTube', accepts: {
      en: 'Video with title, tags and privacy.',
      es: 'Video con título, etiquetas y privacidad.',
    } },
    { name: 'TikTok', accepts: {
      en: 'Video with the privacy and interactions you choose.',
      es: 'Video con la privacidad e interacciones que elijas.',
    } },
  ],
  dataNote: {
    en: `${legalApp} only uses your data to create and publish what you ask for and to show you its metrics. It does not sell it or share it with third parties for advertising. You can disconnect your accounts and ask for your data to be deleted at any time by writing to ${legalEmail}.`,
    es: `${legalApp} solo usa tus datos para crear y publicar lo que pides y mostrarte sus métricas. No los vende ni los comparte con terceros para publicidad. Puedes desconectar tus cuentas y pedir que se borren tus datos en cualquier momento escribiendo a ${legalEmail}.`,
  },
  disclaimer: {
    en: `Instagram, Facebook, YouTube and TikTok are trademarks of their respective owners. ${legalApp} is not affiliated with, sponsored by or endorsed by those companies.`,
    es: `Instagram, Facebook, YouTube y TikTok son marcas de sus respectivos dueños. ${legalApp} no está afiliado a esas empresas, ni patrocinado o respaldado por ellas.`,
  },
  links: [
    { label: { en: 'Privacy policy', es: 'Política de privacidad' }, to: '/privacy' },
    { label: { en: 'Terms of service', es: 'Términos de servicio' }, to: '/terms' },
    { label: { en: 'How to delete your data', es: 'Cómo eliminar tus datos' }, to: '/privacy#data-deletion' },
  ],
};
