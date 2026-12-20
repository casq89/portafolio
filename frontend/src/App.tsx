import { useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import Layout from './components/Layout';
import { changeLanguage, languageFor } from './i18n';
import BritishAirways from './screens/BritishAirways';
import Hobbies from './screens/Hobbies';
import Home from './screens/Home';
import InvitationHomes from './screens/InvitationHomes';
import Konecta from './screens/Konecta';
import MapsDemo from './screens/MapsDemo';
import Privacy from './screens/Privacy';
import Publisher from './screens/Publisher';
import Queues from './screens/Queues';
import Terms from './screens/Terms';

// Addresses the portfolio screens had before moving under /portfolio: old shared links keep working.
const movedRoutes = ['/konecta', '/invitation-homes', '/british-airways', '/hobbies', '/queues', '/maps-demo'];

function App() {
  const { pathname } = useLocation();

  // Everything is below and nothing is memoized: changing the language renders all of it again.
  useTranslation();
  // Without a choice of the visitor, the portfolio and Publisher have different languages. Before painting, so none flashes.
  useLayoutEffect(() => changeLanguage(languageFor(pathname)), [pathname]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Publisher />} />
        <Route path="/portfolio" element={<Home />} />
        <Route path="/portfolio/konecta" element={<Konecta />} />
        <Route path="/portfolio/invitation-homes" element={<InvitationHomes />} />
        <Route path="/portfolio/british-airways" element={<BritishAirways />} />
        <Route path="/portfolio/hobbies" element={<Hobbies />} />
        <Route path="/portfolio/queues" element={<Queues />} />
        <Route path="/portfolio/maps-demo" element={<MapsDemo />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        {movedRoutes.map((route) => (
          <Route key={route} path={route} element={<Navigate to={`/portfolio${route}`} replace />} />
        ))}
        <Route path="/portfolio/*" element={<Navigate to="/portfolio" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
