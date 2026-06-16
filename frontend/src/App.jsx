import { useEffect } from 'react';
import { Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppLayout = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const section = searchParams.get('section') || 'home';

  const setSection = (s) => {
    setSearchParams(s === 'home' ? {} : { section: s });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar section={section} setSection={setSection} />
      <main>
        <div key={section} className="section-view">
          {section === 'home' && <Home />}
          {section === 'shop' && <Shop />}
          {section === 'cart' && <Cart onBack={() => setSection('home')} />}
          {section === 'offers' && (
            <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
              <h2 style={{ color: 'var(--primary-gold)', marginBottom: '1rem' }}>Special Offers</h2>
              <p style={{ color: 'var(--text-muted)' }}>Coming soon...</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <CartProvider>
      <div className="app">
        <Routes>
          <Route path="/" element={<AppLayout />} />
          <Route path="/login" element={<><Navbar /><main><Login /></main></>} />
          <Route
            path="/admin"
            element={<><Navbar /><main><ProtectedRoute><AdminDashboard /></ProtectedRoute></main></>}
          />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
