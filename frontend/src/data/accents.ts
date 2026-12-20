import type { Text } from '../i18n';

export interface Accent {
  id: string;
  /** Accessible name; the picker only shows the color swatch. */
  label: Text;
  color: string;
  /** Text color used on top of the accent background. */
  onColor: string;
}

const dark = '#0c0c0e';
const light = '#ededf0';

export const accents: Accent[] = [
  { id: 'orange', label: { en: 'Orange', es: 'Naranja' }, color: '#ff8a3d', onColor: dark },
  { id: 'silver', label: { en: 'Silver', es: 'Plateado' }, color: '#c9c9c9', onColor: dark },
  { id: 'lime', label: { en: 'Lime', es: 'Lima' }, color: '#81ff6b', onColor: dark },
  { id: 'blue', label: { en: 'Blue', es: 'Azul' }, color: '#004dd1', onColor: light },
  { id: 'violet', label: { en: 'Violet', es: 'Violeta' }, color: '#7454ff', onColor: light },
];

export const defaultAccent = accents[0];
