import { Link } from 'react-router';
import SectionHeader from '../../components/SectionHeader';
import Window from '../../components/Window';
import { publisher as content, signupUrl, type PublisherContent } from '../../data/publisher';
import { localize, t } from '../../i18n';
import Videos from './components/Videos';

function Publisher() {
  const publisher = localize<PublisherContent>(content);

  return (
    <section className="py-10 md:pb-24">
      <SectionHeader path="~/casq89-publisher" title={publisher.name} description={publisher.description} />

      <div className="mt-10 grid gap-6 font-mono text-sm leading-relaxed text-muted md:grid-cols-2">
        <Window title={t('what it is')} className="md:col-span-2">
          <div className="p-6">
            {publisher.intro.map((paragraph) => (
              <p key={paragraph} className="mt-3 first:mt-0">
                {paragraph}
              </p>
            ))}
          </div>
        </Window>

        <Window title={t('see it in one minute')} className="md:col-span-2">
          <Videos videos={publisher.videos} />
        </Window>

        <Window title={t('how it works')}>
          <div className="p-6">
            <ol className="list-decimal space-y-2 pl-5">
              {publisher.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <a
              href={signupUrl}
              className="mt-6 inline-block rounded-[10px] bg-accent px-[18px] py-2.5 font-semibold text-on-accent"
            >
              {t('Create account')}
            </a>
          </div>
        </Window>

        <Window title={t('networks')}>
          <div className="p-6">
            <ul className="space-y-3">
              {publisher.networks.map((network) => (
                <li key={network.name}>
                  <span className="font-bold text-fg">{network.name}</span>
                  <span className="block">{network.accepts}</span>
                </li>
              ))}
            </ul>
          </div>
        </Window>

        <Window title={t('your data')} highlighted className="md:col-span-2">
          <div className="p-6">
            <p>{publisher.dataNote}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {publisher.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-accent underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-subtle">{publisher.disclaimer}</p>
          </div>
        </Window>
      </div>
    </section>
  );
}

export default Publisher;
