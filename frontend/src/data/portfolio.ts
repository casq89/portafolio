// Portfolio content. Text in square brackets is placeholder copy to fill in.

import kcrmCover from '../assets/kcrm-cover.webp';
import type { Localized } from '../i18n';
import { britishAirwaysScreens } from './britishAirways';
import { invitationHomesScreens } from './invitationHomes';

export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  category: string;
  /** Internal route with the project's case study; makes the whole card clickable. */
  route?: string;
  /** Experience entry for the downloadable CV, written in CV style (no first person). */
  cv?: { title: string; points: string[] };
  /** Years worked on the project, shown under the title, e.g. "2018 — 2022". */
  period?: string;
  /** Consultancy the work was done through, shown next to the period as "via <name>". */
  via?: string;
  /** `position` is a CSS object-position, to choose which part of the image the card crop shows. */
  image?: { src: string; alt: string; position?: string };
  codeUrl?: string;
  demoUrl?: string;
}

interface SocialLink {
  name: string;
  url: string;
}

export const navLinks: Localized<NavLink[]> = [
  { label: { en: 'projects', es: 'proyectos' }, href: '/portfolio#projects' },
  { label: 'demos', href: '/portfolio#demos' },
  { label: { en: 'contact', es: 'contacto' }, href: '/portfolio#contact' },
  { label: 'hobbies', href: '/portfolio/hobbies' },
];

export const projects: Localized<Project[]> = [
  {
    name: 'KCRM · Konecta',
    description:
      {
        en: 'Full stack developer on the CRM behind a contact-center operation: backend, frontend and DB2, managing projects end to end and later leading the development team.',
        es: 'Desarrollador full stack en el CRM que sostiene la operación de un contact center: backend, frontend y DB2, con gestión de proyectos de principio a fin y, más adelante, al frente del equipo de desarrollo.',
      },
    category: 'full stack',
    route: '/portfolio/konecta',
    cv: {
      title: { en: 'Full stack developer / Team lead', es: 'Desarrollador full stack / Líder de equipo' },
      points: [
        {
          en: "Developed inbound, outbound and WhatsApp chat campaigns embedded in KCRM, the web CRM behind Konecta's contact-center operation.",
          es: 'Desarrollé campañas inbound, outbound y de chat por WhatsApp integradas en KCRM, el CRM web de la operación de contact center de Konecta.',
        },
        {
          en: 'Built features end to end across backend, frontend and web solutions, with DB2 as the database engine.',
          es: 'Construí funciones de principio a fin en backend, frontend y soluciones web, con DB2 como motor de base de datos.',
        },
        { en: 'Managed projects from scope to delivery.', es: 'Gestioné proyectos desde su alcance hasta la entrega.' },
        {
          en: 'Led the development team in a second stage: setting priorities, reviewing code and keeping the platform moving.',
          es: 'Lideré el equipo de desarrollo en una segunda etapa: definición de prioridades, revisión de código y evolución de la plataforma.',
        },
      ],
    },
    period: '2018 — 2022',
    image: { src: kcrmCover, alt: {
      en: 'KCRM by Konecta logo over a network of connected nodes',
      es: 'Logo de KCRM de Konecta sobre una red de nodos conectados',
    } },
  },
  {
    name: 'Invitation Homes',
    description:
      {
        en: 'Full stack developer at 10Pearls on a home rental app for iOS and Android: React Native on the front, Node.js on AWS Lambda behind it and infrastructure in Terraform.',
        es: 'Desarrollador full stack en 10Pearls en una app de alquiler de casas para iOS y Android: React Native al frente, Node.js en AWS Lambda detrás e infraestructura en Terraform.',
      },
    category: { en: 'mobile', es: 'móvil' },
    route: '/portfolio/invitation-homes',
    cv: {
      title: { en: 'Full stack web developer', es: 'Desarrollador web full stack' },
      points: [
        {
          en: 'Built the Invitation Homes app for iOS and Android with React Native, from interactive map search and home tours to move-in and rent payments.',
          es: 'Construí la app de Invitation Homes para iOS y Android con React Native, desde la búsqueda en un mapa interactivo y las visitas a las casas hasta la mudanza y el pago del alquiler.',
        },
        {
          en: 'Developed the Node.js services behind it, running on AWS Lambda.',
          es: 'Desarrollé los servicios en Node.js que la sostienen, sobre AWS Lambda.',
        },
        {
          en: 'Defined and maintained the infrastructure as code with Terraform.',
          es: 'Definí y mantuve la infraestructura como código con Terraform.',
        },
      ],
    },
    period: '2022 — 2024',
    via: '10Pearls',
    image: {
      src: invitationHomesScreens.cover.src,
      alt: { en: 'Invitation Homes app logo', es: 'Logo de la app de Invitation Homes' },
      position: '50% 8%',
    },
  },
  {
    name: 'British Airways',
    description:
      {
        en: 'Frontend developer turned Tech Lead at Globant on the airline’s React Native app, used by millions worldwide, in a project of more than 500 people.',
        es: 'De desarrollador frontend a Tech Lead en Globant en la app en React Native de la aerolínea, que usan millones de personas en todo el mundo, en un proyecto de más de 500 personas.',
      },
    category: { en: 'mobile', es: 'móvil' },
    route: '/portfolio/british-airways',
    cv: {
      title: { en: 'Frontend developer / Tech Lead', es: 'Desarrollador frontend / Tech Lead' },
      points: [
        {
          en: 'Working on the British Airways app for iOS and Android, used by millions of travellers worldwide, in a project of more than 500 people.',
          es: 'Trabajo en la app de British Airways para iOS y Android, que usan millones de viajeros en todo el mundo, en un proyecto de más de 500 personas.',
        },
        {
          en: 'Developed features in a large-scale React Native codebase: booking, trip management and day of travel.',
          es: 'Desarrollé funciones en un código de React Native de gran escala: reservas, gestión de viajes y día del viaje.',
        },
        {
          en: 'Promoted to Tech Lead in a second stage, leading a development team within the project.',
          es: 'Ascendido a Tech Lead en una segunda etapa, al frente de un equipo de desarrollo dentro del proyecto.',
        },
      ],
    },
    period: { en: '2024 — present', es: '2024 — presente' },
    via: 'Globant',
    image: {
      src: britishAirwaysScreens.cover.src,
      alt: { en: 'British Airways app: Your journey starts here', es: 'App de British Airways: tu viaje empieza aquí' },
      position: '50% 6%',
    },
  },
];

export const email = 'contacto@casq89.com';

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/casq89' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/camilo-sanchez-155709402/' },
  { name: 'Email', url: `mailto:${email}` },
];

export interface Profile {
  name: string;
  role: string;
  summary: string;
}

/** Who I am: shown in the Hero and used to build the downloadable CV. */
export const profile: Localized<Profile> & { name: string } = {
  name: 'Camilo Sanchez',
  role: { en: 'Software Engineer', es: 'Ingeniero de software' },
  summary:
    {
      en: "I'm Camilo, a software engineer who leads development teams without leaving the code behind. I build web and mobile products with React, React Native and Node.js, designing scalable architectures and applying advanced patterns so they stay maintainable as they grow. Hands on the keyboard, eyes on the big picture.",
      es: 'Soy Camilo, ingeniero de software: lidero equipos de desarrollo sin dejar de lado el código. Construyo productos web y móviles con React, React Native y Node.js, con arquitecturas escalables y patrones avanzados para que sigan siendo fáciles de mantener a medida que crecen. Las manos en el teclado y la mirada en el panorama completo.',
    },
};

/** Tech stack, listed in the Hero terminal and in the CV. */
export const skills = [
  'react-native',
  'react',
  'node',
  'nextjs',
  'sql',
  'advanced-js-patterns',
  'frontend-design-patterns',
  'unit-and-integration-tests',
];
