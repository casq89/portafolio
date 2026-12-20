import car1 from '../assets/hobbies/cars/car-1.webp';
import car2 from '../assets/hobbies/cars/car-2.webp';
import car3 from '../assets/hobbies/cars/car-3.webp';
import car4 from '../assets/hobbies/cars/car-4.webp';
import car5 from '../assets/hobbies/cars/car-5.webp';
import car6 from '../assets/hobbies/cars/car-6.webp';
import car7 from '../assets/hobbies/cars/car-7.webp';
import car8 from '../assets/hobbies/cars/car-8.webp';
import chess3 from '../assets/hobbies/chess/chess-3.webp';
import chess4 from '../assets/hobbies/chess/chess-4.webp';
import glassSet from '../assets/hobbies/chess/glass-set.webp';
import woodSet from '../assets/hobbies/chess/wood-set.webp';
import kite1 from '../assets/hobbies/kites/kite-1.webp';
import kite2 from '../assets/hobbies/kites/kite-2.webp';
import kite3 from '../assets/hobbies/kites/kite-3.webp';
import kite4 from '../assets/hobbies/kites/kite-4.webp';
import kite5 from '../assets/hobbies/kites/kite-5.webp';
import type { Localized } from '../i18n';

export interface HobbyImage {
  src: string;
  alt: string;
}

export interface Hobby {
  name: string;
  description: string;
  images: HobbyImage[];
}

export const hobbies: Localized<Hobby[]> = [
  {
    name: { en: 'Chess', es: 'Ajedrez' },
    description: {
      en: 'Openings, tactics and the occasional blunder. Same muscle as debugging: think a few moves ahead.',
      es: 'Aperturas, táctica y algún que otro error garrafal. Es el mismo músculo que depurar: pensar varias jugadas por delante.',
    },
    images: [
      { src: glassSet, alt: {
        en: 'Glass chess set with clear and frosted pieces on a glass board',
        es: 'Ajedrez de vidrio con piezas transparentes y esmeriladas sobre un tablero de vidrio',
      } },
      { src: woodSet, alt: {
        en: 'Wooden chess set in its starting position on a folding board',
        es: 'Ajedrez de madera en la posición inicial sobre un tablero plegable',
      } },
      { src: chess3, alt: {
        en: "Scholar's mate: the white queen takes f7 with checkmate",
        es: 'Mate del pastor: la dama blanca toma f7 y da jaque mate',
      } },
      { src: chess4, alt: {
        en: "Final position of Morphy's Opera Game, checkmate with the rook on d8",
        es: 'Posición final de la partida de la ópera de Morphy, jaque mate con la torre en d8',
      } },
    ],
  },
  {
    name: { en: 'Car drawing', es: 'Dibujo de carros' },
    description: {
      en: 'Pencil and marker drawings of the cars I like, from supercars to movie classics.',
      es: 'Dibujos a lápiz y marcador de los carros que me gustan, desde superdeportivos hasta clásicos del cine.',
    },
    images: [
      { src: car1, alt: {
        en: 'Graphite drawing of a Lamborghini Reventón',
        es: 'Dibujo a grafito de un Lamborghini Reventón',
      } },
      { src: car2, alt: {
        en: 'Framed drawing of a white Volkswagen Beetle with the number 53 and racing stripes',
        es: 'Dibujo enmarcado de un Volkswagen Escarabajo blanco con el número 53 y franjas de carreras',
      } },
      { src: car3, alt: {
        en: 'Framed drawing of a yellow Chevrolet Camaro with black stripes and an Autobot logo',
        es: 'Dibujo enmarcado de un Chevrolet Camaro amarillo con franjas negras y un logo de los Autobots',
      } },
      { src: car4, alt: {
        en: 'Sketchbook drawing of a black and blue Bugatti Chiron',
        es: 'Dibujo en un cuaderno de un Bugatti Chiron negro y azul',
      } },
      { src: car5, alt: {
        en: 'Holding up a framed drawing of a black Toyota Tundra pickup',
        es: 'Sosteniendo un dibujo enmarcado de una camioneta Toyota Tundra negra',
      } },
      { src: car6, alt: {
        en: 'Framed drawing of a black and silver Audi R8',
        es: 'Dibujo enmarcado de un Audi R8 negro y plateado',
      } },
      { src: car7, alt: {
        en: 'Drawing of a black Toyota Tundra pickup under the Clínica del Play logo',
        es: 'Dibujo de una camioneta Toyota Tundra negra bajo el logo de Clínica del Play',
      } },
      { src: car8, alt: {
        en: 'Framed drawing of a black Ferrari with red flame details',
        es: 'Dibujo enmarcado de un Ferrari negro con detalles de llamas rojas',
      } },
    ],
  },
  {
    name: { en: 'Kites', es: 'Cometas' },
    description: {
      en: 'Building and flying kites on windy afternoons in the mountains.',
      es: 'Construir y volar cometas en tardes de viento en las montañas.',
    },
    images: [
      { src: kite1, alt: {
        en: 'Person flying a small kite over an open field',
        es: 'Persona que vuela una cometa pequeña en un campo abierto',
      } },
      { src: kite2, alt: {
        en: 'Two people watching a red kite fly over the mountains',
        es: 'Dos personas que miran una cometa roja volar sobre las montañas',
      } },
      { src: kite3, alt: {
        en: 'Blue and black geometric kite against a cloudy sky',
        es: 'Cometa geométrica azul y negra contra un cielo nublado',
      } },
      { src: kite4, alt: {
        en: 'Black and white kite with a Decepticon design in the sky',
        es: 'Cometa blanca y negra con un diseño de los Decepticons en el cielo',
      } },
      { src: kite5, alt: {
        en: 'Blue and black kite flying over green mountains',
        es: 'Cometa azul y negra que vuela sobre montañas verdes',
      } },
    ],
  },
];
