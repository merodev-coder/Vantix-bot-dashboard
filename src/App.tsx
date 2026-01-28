import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/layout/Layout';
import Overview from '@/pages/Overview';
import Shop from '@/pages/Shop';
import Settings from '@/pages/Settings';
import Commands from '@/pages/Commands';

function App() {
  return (
    
    <BrowserRouter basename="/Vantix-bot-dashboard">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="shop" element={<Shop />} />
          <Route path="commands" element={<Commands />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;