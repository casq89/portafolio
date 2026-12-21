interface SectionHeaderProps {
  path: string;
  title: string;
  description?: string;
  /** h1 when the header is the screen's main title, such as a legal document's. */
  level?: 'h1' | 'h2';
}

function SectionHeader({ path, title, description, level: Heading = 'h2' }: SectionHeaderProps) {
  return (
    <header className="mb-12">
      <p className="mb-2 font-mono text-sm text-accent">{path}</p>
      <Heading className="font-display text-4xl leading-none font-bold tracking-tight sm:text-5xl">{title}</Heading>
      {description && <p className="mt-3 max-w-xl font-mono text-muted">{description}</p>}
    </header>
  );
}

export default SectionHeader;
