import { Link } from 'react-router';
import BackLink from '../BackLink';
import SectionHeader from '../SectionHeader';
import type { LegalDocument as LegalDocumentData, LegalLink } from '../../data/legal';
import { localize, t, type Localized } from '../../i18n';

interface LegalDocumentProps {
  document: Localized<LegalDocumentData>;
}

const linkClass = 'text-accent underline-offset-4 hover:underline';

function DocumentLink({ link }: { link: LegalLink }) {
  if (link.href.startsWith('/')) {
    return (
      <Link to={link.href} className={linkClass}>
        {link.label}
      </Link>
    );
  }
  const external = link.href.startsWith('http');
  return (
    <a
      href={link.href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={linkClass}
    >
      {link.label}
    </a>
  );
}

function LegalDocument({ document: content }: LegalDocumentProps) {
  const document = localize<LegalDocumentData>(content);

  return (
    <section className="py-10 md:pb-24">
      <BackLink to="/" path="~/casq89-publisher" />

      <div className="mt-8">
        <SectionHeader level="h1" path={document.path} title={document.title} description={document.description} />
      </div>

      <article className="mt-10 max-w-3xl rounded-2xl border-[1.5px] border-edge bg-surface p-6 font-mono text-sm leading-relaxed text-muted md:p-10">
        <p className="text-xs text-subtle">{t('Last updated: {{date}}', { date: document.updatedAt })}</p>

        {document.sections.map((section) => (
          <div key={section.heading} id={section.id} className="mt-8 scroll-mt-24">
            <h2 className="font-display text-lg font-bold text-fg">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3">
                {paragraph}
              </p>
            ))}
            {section.items && (
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.links && (
              <ul className="mt-3 space-y-1">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <DocumentLink link={link} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </article>
    </section>
  );
}

export default LegalDocument;
