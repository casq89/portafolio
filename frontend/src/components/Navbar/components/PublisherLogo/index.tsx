interface PublisherLogoProps {
  className?: string;
}

// ">_ casq89 publisher" (the ">" is a play button), the logo of the Publisher app (components/BrandLogo in that project):
// the letter system of components/Logo, with a 28-unit advance per letter.
const ADVANCE = 28;
const NAME_X = 182;

const CASQ89 = [
  'M19 6V2H1V22H19V18',
  'M2 2H17V22H21M17 12H2V22H17',
  'M19 5V2H1V12H19V22H1V19',
  'M17 2H1V22H17M17 2V32M13 32H21',
  'M1 -8H19V22H1ZM1 7H19',
  'M19 7H1V-8H19V22H1',
];

const PUBLISHER = [
  'M3 2H19V22H3M3 2V32M-1 32H7',
  'M1 2V22H17V2M17 22H21',
  'M-3 -8H1V22H19V2H1',
  'M3 -8H10V22M3 22H17',
  'M3 2H10V22M3 22H17M10 -7V-7.01',
  'M19 5V2H1V12H19V22H1V19',
  'M-3 -8H1V22M1 2H19V22',
  'M1 12H19V2H1V22H19V18',
  'M1 2V22M1 2H17V6',
];

function PublisherLogo({ className = '' }: PublisherLogoProps) {
  return (
    <svg
      viewBox="-64 -13 491 50"
      fill="none"
      strokeLinecap="square"
      strokeLinejoin="miter"
      role="img"
      aria-label="Casq89 Publisher"
      className={className}
    >
      <path className="fill-accent" d="M-62 -11V21L-36 5Z" />
      <path d="M-38 26H-21" stroke="currentColor" strokeWidth={7} />
      <g stroke="currentColor" strokeWidth={5}>
        {CASQ89.map((d, i) => (
          <path key={d} transform={`translate(${i * ADVANCE} 0)`} d={d} />
        ))}
      </g>
      <g className="stroke-muted" strokeWidth={2.5} transform={`translate(${NAME_X} 0)`}>
        {PUBLISHER.map((d, i) => (
          <path key={d} transform={`translate(${i * ADVANCE} 0)`} d={d} />
        ))}
      </g>
    </svg>
  );
}

export default PublisherLogo;
