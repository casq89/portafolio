// Case study content for the British Airways mobile app (screens/BritishAirways).
// Screenshots come from the app's App Store listing.

import booking from '../assets/british-airways/booking.webp';
import cover from '../assets/british-airways/cover.webp';
import dayOfTravel from '../assets/british-airways/day-of-travel.webp';
import liveActivity from '../assets/british-airways/live-activity.webp';
import manage from '../assets/british-airways/manage.webp';
import type { Localized, Text } from '../i18n';
import type { CaseStudy, CaseStudyFeature, Screenshot } from './caseStudy';

export type BritishAirwaysFeatureId = 'architecture' | 'booking' | 'dayOfTravel';

export const britishAirwaysScreens = {
  cover: { src: cover, alt: {
    en: 'British Airways app: Your journey starts here',
    es: 'App de British Airways: tu viaje empieza aquí',
  } },
  booking: { src: booking, alt: {
    en: 'Flight search screen with origin, destination, dates and travel class',
    es: 'Pantalla de búsqueda de vuelos con origen, destino, fechas y clase',
  } },
  manage: { src: manage, alt: {
    en: 'Manage booking screen with seats, baggage and passenger details',
    es: 'Pantalla para gestionar la reserva con asientos, equipaje y datos de los pasajeros',
  } },
  dayOfTravel: { src: dayOfTravel, alt: {
    en: 'Day of travel screen with gate status, gate, seat and boarding group',
    es: 'Pantalla del día del viaje con el estado de la puerta, la puerta, el asiento y el grupo de embarque',
  } },
  liveActivity: { src: liveActivity, alt: {
    en: 'Lock screen Live Activity with the flight status',
    es: 'Live Activity en la pantalla de bloqueo con el estado del vuelo',
  } },
} satisfies Record<string, Localized<Screenshot>>;

export type BritishAirwaysScreens = Record<keyof typeof britishAirwaysScreens, Screenshot>;

export const britishAirways: Localized<CaseStudy> = {
  path: '~/projects/british-airways',
  name: 'British Airways',
  via: 'Globant',
  tagline: {
    en: 'From frontend developer to Tech Lead at Globant.',
    es: 'De desarrollador frontend a Tech Lead en Globant.',
  },
  intro:
    {
      en: "At Globant I work on the British Airways app for iOS and Android, used by millions of travellers around the world to book flights, manage their trips, get through the day of travel and track their rewards. It's the most robust project I've been part of, with more than 500 people involved. I started as a frontend developer on its React Native codebase and, in a second stage, stepped up as Tech Lead, leading a development team within the project.",
      es: 'En Globant trabajo en la app de British Airways para iOS y Android, que usan millones de viajeros en todo el mundo para reservar vuelos, gestionar sus viajes, resolver el día del viaje y seguir sus recompensas. Es el proyecto más robusto en el que he participado, con más de 500 personas involucradas. Empecé como desarrollador frontend en su código de React Native y, en una segunda etapa, pasé a ser Tech Lead, al frente de un equipo de desarrollo dentro del proyecto.',
    },
  tags: ['react-native', 'ios', 'android', 'modular architecture'],
  highlights: [
    { label: { en: 'role', es: 'rol' }, value: { en: 'Frontend developer → Tech Lead', es: 'Desarrollador frontend → Tech Lead' } },
    { label: { en: 'scale', es: 'escala' }, value: {
      en: '500+ people · millions of users',
      es: 'más de 500 personas · millones de usuarios',
    } },
    { label: 'app store', value: { en: '4.5 ★ · 278K ratings', es: '4,5 ★ · 278.000 valoraciones' } },
  ],
  link: { label: { en: 'View on the App Store', es: 'Ver en la App Store' }, url: 'https://apps.apple.com/us/app/british-airways/id284793089' },
};

export const britishAirwaysFeatures: Localized<CaseStudyFeature<BritishAirwaysFeatureId>[]> = [
  {
    id: 'architecture',
    kicker: { en: '01 · architecture', es: '01 · arquitectura' },
    title: { en: 'Built for scale', es: 'Hecha para escalar' },
    body: {
      en: 'A large app organized into well-defined modules, each one covering a part of the journey, so the product can keep growing without losing consistency for travellers on iOS and Android.',
      es: 'Una app grande organizada en módulos bien definidos, cada uno a cargo de una parte del viaje, para que el producto siga creciendo sin perder consistencia para quienes viajan con iOS y Android.',
    },
    points: [{ en: 'Modular, scalable architecture', es: 'Arquitectura modular y escalable' }, {
      en: 'Each area of the journey well isolated',
      es: 'Cada área del viaje bien aislada',
    }, {
      en: 'One consistent experience on iOS and Android',
      es: 'Una experiencia consistente en iOS y Android',
    }],
  },
  {
    id: 'booking',
    kicker: { en: '02 · booking', es: '02 · reservas' },
    title: { en: 'Book and manage trips', es: 'Reservar y gestionar viajes' },
    body: {
      en: 'Search and book flights, then manage everything about the trip from the same place: seats, baggage and passenger details.',
      es: 'Buscar y reservar vuelos, y después gestionar todo lo del viaje desde el mismo lugar: asientos, equipaje y datos de los pasajeros.',
    },
    points: [{ en: 'Flight search and booking', es: 'Búsqueda y reserva de vuelos' }, { en: 'Seats and baggage', es: 'Asientos y equipaje' }, {
      en: 'Passenger details',
      es: 'Datos de los pasajeros',
    }],
  },
  {
    id: 'dayOfTravel',
    kicker: { en: '03 · on the day', es: '03 · el día del viaje' },
    title: { en: 'With you on the day of travel', es: 'Contigo el día del viaje' },
    body: {
      en: 'Gate status, seat and boarding group at a glance, plus live flight updates right on the lock screen, so nobody has to dig for information at the airport.',
      es: 'El estado de la puerta, el asiento y el grupo de embarque de un vistazo, y las novedades del vuelo en vivo en la pantalla de bloqueo, para que nadie tenga que buscar información en el aeropuerto.',
    },
    points: [{ en: 'Gate, seat and boarding info', es: 'Puerta, asiento y embarque' }, {
      en: 'Live Activities on the lock screen',
      es: 'Live Activities en la pantalla de bloqueo',
    }, {
      en: 'Real-time flight status',
      es: 'Estado del vuelo en tiempo real',
    }],
  },
];

/** Legal note shown at the bottom of the case study. */
export const britishAirwaysDisclaimer: Text =
  {
    en: 'British Airways is a trademark of its respective owner. I worked on this app as part of the Globant team; this portfolio is not affiliated with or endorsed by British Airways. Screenshots are from the publicly released app.',
    es: 'British Airways es una marca de su respectivo dueño. Trabajé en esta app como parte del equipo de Globant; este portafolio no está afiliado a British Airways ni respaldado por ella. Las capturas son de la app publicada.',
  };
