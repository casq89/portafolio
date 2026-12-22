// Shared types for the legal documents (/terms and /privacy) of the Publisher app.
// Keep both languages of every document saying the same.
import type { Text } from '../i18n';

export interface LegalLink {
  label: string;
  /** Internal route (starts with `/`), `mailto:` or external URL. */
  href: string;
}

export interface LegalSection {
  /** Anchor so a section can be linked directly (`/privacy#data-deletion`). */
  id?: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  links?: LegalLink[];
}

export interface LegalDocument {
  path: string;
  title: string;
  description: string;
  updatedAt: string;
  sections: LegalSection[];
}

export const legalApp = 'Casq89 Publisher';
export const legalOwner = 'Camilo Sánchez';
export const legalEmail = 'contacto@casq89.com';
export const legalAddress = 'Carrera 27 F, Envigado, Antioquia, Colombia';
export const legalPhone = '(604) 422 2567';
export const legalUpdatedAt: Text = { en: 'December 22, 2026', es: '22 de diciembre de 2026' };
