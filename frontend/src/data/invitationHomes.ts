// Case study content for the Invitation Homes mobile app (screens/InvitationHomes).
// Screenshots come from the app's App Store listing.

import checklist from '../assets/invitation-homes/checklist.webp';
import cover from '../assets/invitation-homes/cover.webp';
import lease from '../assets/invitation-homes/lease.webp';
import payments from '../assets/invitation-homes/payments.webp';
import search from '../assets/invitation-homes/search.webp';
import tour from '../assets/invitation-homes/tour.webp';
import type { Localized, Text } from '../i18n';
import type { CaseStudy, CaseStudyFeature, Screenshot } from './caseStudy';

export type InvitationHomesFeatureId = 'map' | 'tours' | 'residents' | 'architecture';

export const invitationHomesScreens = {
  cover: { src: cover, alt: {
    en: 'Invitation Homes app: Rent smart. Get more.',
    es: 'App de Invitation Homes: alquila con inteligencia y recibe más',
  } },
  search: { src: search, alt: {
    en: 'Saved homes screen with favorites and a 360° tour badge',
    es: 'Pantalla de casas guardadas con favoritas y una insignia de recorrido en 360°',
  } },
  tour: { src: tour, alt: {
    en: 'Home detail screen with a 3D tour player',
    es: 'Pantalla de detalle de una casa con un recorrido en 3D',
  } },
  checklist: { src: checklist, alt: {
    en: 'Move-in checklist with tasks before, during and after the move',
    es: 'Lista de la mudanza con tareas para antes, durante y después',
  } },
  payments: { src: payments, alt: {
    en: 'My Home screen with balance due, last payment and autopay',
    es: 'Pantalla My Home con el saldo pendiente, el último pago y el pago automático',
  } },
  lease: { src: lease, alt: {
    en: 'Lease details screen with the lease period',
    es: 'Pantalla con los datos del contrato y su duración',
  } },
} satisfies Record<string, Localized<Screenshot>>;

export type InvitationHomesScreens = Record<keyof typeof invitationHomesScreens, Screenshot>;

export const invitationHomes: Localized<CaseStudy> = {
  path: '~/projects/invitation-homes',
  name: 'Invitation Homes',
  via: '10Pearls',
  tagline: {
    en: 'Full stack at 10Pearls, from the app to the cloud.',
    es: 'Full stack en 10Pearls, de la app a la nube.',
  },
  intro:
    {
      en: 'At 10Pearls I worked as a full stack web developer on the Invitation Homes project, the iOS and Android app of a U.S. single-family home rental company. I worked across the whole stack: the React Native app that takes people from an interactive map search to paying rent, the Node.js services running on AWS Lambda behind it, and the infrastructure defined in Terraform.',
      es: 'En 10Pearls trabajé como desarrollador web full stack en el proyecto Invitation Homes, la app para iOS y Android de una empresa de alquiler de casas unifamiliares de Estados Unidos. Trabajé en todo el stack: la app en React Native, que lleva a las personas desde la búsqueda en un mapa interactivo hasta el pago del alquiler, los servicios en Node.js que corren detrás en AWS Lambda, y la infraestructura definida en Terraform.',
    },
  tags: ['react-native', 'ios', 'android', 'maps', 'node', 'aws lambda', 'terraform'],
  highlights: [
    { label: { en: 'role', es: 'rol' }, value: { en: 'Full stack web developer', es: 'Desarrollador web full stack' } },
    { label: { en: 'platforms', es: 'plataformas' }, value: 'iOS · Android' },
    { label: 'app store', value: { en: '4.9 ★ rating', es: '4,9 ★ de valoración' } },
  ],
  link: { label: { en: 'View on the App Store', es: 'Ver en la App Store' }, url: 'https://apps.apple.com/us/app/invitation-homes/id1613172655' },
};

export const invitationHomesFeatures: Localized<CaseStudyFeature<InvitationHomesFeatureId>[]> = [
  {
    id: 'map',
    kicker: { en: '01 · search', es: '01 · búsqueda' },
    title: { en: 'Interactive map search', es: 'Búsqueda en un mapa interactivo' },
    body: {
      en: 'A native maps SDK used for the home search: every available home shows up as a price pin on an interactive map that stays in sync with the list. Move the map, tap a pin or filter by price, size and features, and the results follow.',
      es: 'Un SDK nativo de mapas para buscar casa: cada casa disponible aparece como un pin con su precio en un mapa interactivo que va sincronizado con la lista. Mueve el mapa, toca un pin o filtra por precio, tamaño y características, y los resultados te siguen.',
    },
    points: [{ en: 'Native maps SDK with price pins', es: 'SDK nativo de mapas con pines de precio' }, {
      en: 'Map and list kept in sync',
      es: 'Mapa y lista siempre sincronizados',
    }, {
      en: 'Filters by price, size and features',
      es: 'Filtros por precio, tamaño y características',
    }],
  },
  {
    id: 'tours',
    kicker: { en: '02 · homes', es: '02 · casas' },
    title: { en: 'Listings, favorites and tours', es: 'Casas, favoritas y visitas' },
    body: {
      en: 'Rich home listings with photos and details, saved favorites and searches, and tours either way: a 3D virtual tour from the couch or an in-person visit scheduled from the app.',
      es: 'Fichas completas de cada casa con fotos y detalles, favoritas y búsquedas guardadas, y visitas como prefieras: un recorrido virtual en 3D desde el sofá o una visita en persona programada desde la app.',
    },
    points: [{ en: 'Favorites and saved searches', es: 'Favoritas y búsquedas guardadas' }, { en: '3D virtual tours', es: 'Recorridos virtuales en 3D' }, {
      en: 'In-person tour scheduling',
      es: 'Visitas en persona programadas',
    }],
  },
  {
    id: 'residents',
    kicker: { en: '03 · residents', es: '03 · residentes' },
    title: { en: 'Move-in and resident experience', es: 'La mudanza y la vida como residente' },
    body: {
      en: 'Once the lease is signed, the app keeps working for the resident: a guided move-in checklist, rent payments in a few steps with autopay, billing history and lease details always at hand.',
      es: 'Cuando se firma el contrato, la app sigue trabajando para el residente: una lista guiada para la mudanza, el pago del alquiler en pocos pasos y con pago automático, y el historial de pagos y los datos del contrato siempre a mano.',
    },
    points: [{ en: 'Move-in checklist', es: 'Lista para la mudanza' }, { en: 'Rent payments and autopay', es: 'Pago del alquiler y pago automático' }, {
      en: 'Billing history and lease details',
      es: 'Historial de pagos y datos del contrato',
    }],
  },
  {
    id: 'architecture',
    kicker: { en: '04 · architecture', es: '04 · arquitectura' },
    title: { en: 'Built to scale', es: 'Construida para escalar' },
    body: {
      en: 'One React Native codebase for iOS and Android, organized with advanced design patterns so features can grow without turning into a tangle. Behind it, a Node.js backend running on AWS Lambda with infrastructure defined in Terraform. I worked on both sides: the app and the services and infrastructure behind it.',
      es: 'Un solo código en React Native para iOS y Android, organizado con patrones de diseño avanzados para que las funciones crezcan sin enredarse. Detrás, un backend en Node.js que corre en AWS Lambda, con la infraestructura definida en Terraform. Trabajé en los dos lados: la app, y los servicios y la infraestructura que la sostienen.',
    },
    points: [
      { en: 'One codebase for iOS and Android', es: 'Un solo código para iOS y Android' },
      { en: 'Advanced design patterns in React Native', es: 'Patrones de diseño avanzados en React Native' },
      {
        en: 'Node.js on AWS Lambda, infrastructure in Terraform',
        es: 'Node.js en AWS Lambda, infraestructura en Terraform',
      },
    ],
  },
];

/** Legal note shown at the bottom of the case study. */
export const invitationHomesDisclaimer: Text =
  {
    en: 'Invitation Homes is a trademark of its respective owner. I worked on this app as part of the 10Pearls team; this portfolio is not affiliated with or endorsed by Invitation Homes. Screenshots are from the publicly released app.',
    es: 'Invitation Homes es una marca de su respectivo dueño. Trabajé en esta app como parte del equipo de 10Pearls; este portafolio no está afiliado a Invitation Homes ni respaldado por ella. Las capturas son de la app publicada.',
  };
