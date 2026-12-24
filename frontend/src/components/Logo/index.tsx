interface LogoProps {
  className?: string;
}

// The "q" of casq89 with a play button inside and the terminal cursor "_" as its foot, then the "casq89" wordmark, drawn with square strokes and slab serifs, like an old typewriter.
// It needs no font and inherits the text color. Each letter sits on a 20-unit grid
// with a shared x-height (y 2 to 22); the digits rise to y -8 and the q's tail drops to y 32.
function Logo({ className = '' }: LogoProps) {
  return (
    <svg
      viewBox="-61 -13 224 50"
      fill="none"
      strokeWidth={5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      role="img"
      aria-label="casq89"
      className={className}
    >
      <g transform="translate(-68.1 -16.9) scale(.9)">
        <path d="M42.5 48V9.5H13.5V38.5H42.5" stroke="currentColor" strokeWidth={7} strokeLinecap="butt" />
        <path className="fill-accent" d="M22 15.5V32.5L36 24ZM39 51H59V58H39Z" />
      </g>
      <g stroke="currentColor">
        <path d="M19 6V2H1V22H19V18" />
        <path transform="translate(28 0)" d="M2 2H17V22H21M17 12H2V22H17" />
        <path transform="translate(56 0)" d="M19 5V2H1V12H19V22H1V19" />
        <path transform="translate(84 0)" d="M17 2H1V22H17M17 2V32M13 32H21" />
        <path transform="translate(112 0)" d="M1 -8H19V22H1ZM1 7H19" />
        <path transform="translate(140 0)" d="M19 7H1V-8H19V22H1" />
      </g>
    </svg>
  );
}

export default Logo;
