import { Navigate, Route, Routes } from 'react-router';
import Layout from './components/Layout';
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

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/konecta" element={<Konecta />} />
        <Route path="/invitation-homes" element={<InvitationHomes />} />
        <Route path="/british-airways" element={<BritishAirways />} />
        <Route path="/hobbies" element={<Hobbies />} />
        <Route path="/queues" element={<Queues />} />
        <Route path="/maps-demo" element={<MapsDemo />} />
        <Route path="/publisher" element={<Publisher />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*"element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
