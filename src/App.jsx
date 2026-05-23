import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SepetProvider } from './context/SepetContext';
import { AuthModalProvider } from './context/AuthModalContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import AnaSayfa from './pages/AnaSayfa';
import HaliDetay from './pages/HaliDetay';
import Sepet from './pages/Sepet';
import Admin from './pages/Admin';
import Siparislerim from './pages/Siparislerim';

function App() {
  return (
    <AuthProvider>
      <AuthModalProvider>
        <SepetProvider>
          <BrowserRouter>
            <Navbar />
            <AuthModal />
            <Routes>
              <Route path="/" element={<AnaSayfa />} />
              <Route path="/hali/:id" element={<HaliDetay />} />
              <Route path="/sepet" element={<Sepet />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/siparislerim" element={<Siparislerim />} />
            </Routes>
          </BrowserRouter>
        </SepetProvider>
      </AuthModalProvider>
    </AuthProvider>
  );
}

export default App;
