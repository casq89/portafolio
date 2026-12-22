// Only for the build (scripts/prerender.mjs): the legal documents as HTML, so that whoever reads them without running
// JavaScript, such as the networks' reviewers, finds the name of the app and the whole text. In English, as they open.
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import Layout from './components/Layout';
import type { LegalDocument } from './data/legal';
import { privacy } from './data/privacy';
import { terms } from './data/terms';
import { localize } from './i18n';
import Privacy from './screens/Privacy';
import Terms from './screens/Terms';

export const pages = [
  { name: 'terms', content: terms, screen: <Terms /> },
  { name: 'privacy', content: privacy, screen: <Privacy /> },
].map(({ name, content, screen }) => {
  const { title, description } = localize<LegalDocument>(content);
  return {
    name,
    title,
    description,
    html: renderToStaticMarkup(
      <StaticRouter location={`/${name}`}>
        <Layout>{screen}</Layout>
      </StaticRouter>,
    ),
  };
});
