// Case study content for the KCRM project at Konecta (screens/Konecta).

import kcrmCover from '../assets/kcrm-cover.webp';
import type { Localized } from '../i18n';
import type { CaseStudy, CaseStudyFeature, Screenshot } from './caseStudy';

export type KonectaFeatureId = 'campaigns' | 'whatsapp' | 'reports';

export const konectaCover: Localized<Screenshot> = { src: kcrmCover, alt: {
  en: 'KCRM by Konecta logo over a network of connected nodes',
  es: 'Logo de KCRM de Konecta sobre una red de nodos conectados',
} };

export const konecta: Localized<CaseStudy> = {
  path: '~/projects/kcrm',
  name: 'KCRM',
  client: 'Konecta',
  tagline: {
    en: 'From full stack developer to development team lead.',
    es: 'De desarrollador full stack a líder del equipo de desarrollo.',
  },
  intro:
    {
      en: "At Konecta I worked on the campaigns embedded in KCRM, the web CRM its contact-center operation runs on. As a full stack developer I owned features end to end, from the backend and DB2 databases to the frontend and the web solutions around them, while also managing projects from scope to delivery. In a second stage I led the development team, setting priorities, reviewing code and keeping the platform moving.",
      es: 'En Konecta trabajé en las campañas integradas en KCRM, el CRM web sobre el que funciona la operación de su contact center. Como desarrollador full stack me encargué de funciones de principio a fin, desde el backend y las bases de datos DB2 hasta el frontend y las soluciones web que los rodean, y también gestioné proyectos desde su alcance hasta la entrega. En una segunda etapa lideré el equipo de desarrollo: definía prioridades, revisaba código y mantenía la plataforma en marcha.',
    },
  tags: ['php', 'javascript', 'react', 'node', 'db2', 'cron', 'whatsapp'],
  highlights: [
    { label: { en: 'campaigns', es: 'campañas' }, value: 'inbound · outbound · chat' },
    { label: { en: 'data', es: 'datos' }, value: { en: 'DB2 reporting', es: 'reportes en DB2' } },
    { label: { en: 'operations', es: 'operación' }, value: { en: 'batch · cron · servers', es: 'batch · cron · servidores' } },
  ],
};

export const konectaFeatures: Localized<CaseStudyFeature<KonectaFeatureId>[]> = [
  {
    id: 'campaigns',
    kicker: { en: '01 · campaigns', es: '01 · campañas' },
    title: { en: 'Inbound and outbound campaigns', es: 'Campañas inbound y outbound' },
    body: {
      en: 'Configurable campaigns for every kind of operation: inbound queues for customers who reach out, and outbound campaigns that reach out to them. Each one with its own flows, forms and business rules, all managed from the same platform.',
      es: 'Campañas configurables para cada tipo de operación: colas de entrada para los clientes que se comunican y campañas de salida que van a buscarlos. Cada una con sus propios flujos, formularios y reglas de negocio, y todas gestionadas desde la misma plataforma.',
    },
    points: [
      { en: 'Inbound and outbound campaign setup', es: 'Configuración de campañas inbound y outbound' },
      { en: 'Custom forms, flows and rules per campaign', es: 'Formularios, flujos y reglas propios de cada campaña' },
      { en: 'Agent and supervisor screens', es: 'Pantallas para agentes y supervisores' },
    ],
  },
  {
    id: 'whatsapp',
    kicker: '02 · chat',
    title: { en: 'WhatsApp chat campaigns', es: 'Campañas de chat por WhatsApp' },
    body: {
      en: 'Chat campaigns over WhatsApp, so the same operation that handles calls can talk to customers where they already are, with every conversation tracked inside the CRM.',
      es: 'Campañas de chat por WhatsApp, para que la misma operación que atiende llamadas hable con los clientes donde ya están, con cada conversación registrada en el CRM.',
    },
    points: [
      { en: 'WhatsApp as another campaign channel', es: 'WhatsApp como un canal más de las campañas' },
      { en: 'Conversations linked to the customer record', es: 'Conversaciones vinculadas a la ficha del cliente' },
      { en: 'One place for voice and chat', es: 'Un solo lugar para voz y chat' },
    ],
  },
  {
    id: 'reports',
    kicker: { en: '03 · data', es: '03 · datos' },
    title: { en: 'Reports on DB2', es: 'Reportes sobre DB2' },
    body: {
      en: "Reports built by querying DB2 databases, turning the operation's raw data into the numbers supervisors and clients rely on to make decisions.",
      es: 'Reportes hechos con consultas a bases de datos DB2, que convierten los datos en bruto de la operación en las cifras con las que supervisores y clientes toman decisiones.',
    },
    points: [{ en: 'SQL queries against DB2', es: 'Consultas SQL sobre DB2' }, {
      en: 'Operational and client-facing reports',
      es: 'Reportes operativos y para clientes',
    }, {
      en: 'Exports for the business teams',
      es: 'Exportaciones para los equipos de negocio',
    }],
  },
];
