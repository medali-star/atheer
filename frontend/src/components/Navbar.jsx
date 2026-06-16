import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, Menu, X, Shield, Info, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = ({ section, setSection }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);
  const isAdmin = !!localStorage.getItem('adminToken');
  const currentSection = section || 'home';
  const { items } = useCart();
  const cartCount = items.reduce((sum, i) => sum + i.qty, 0);

  const goTo = (s) => {
    setIsOpen(false);
    if (s === 'login') { navigate('/login'); return; }
    if (s === 'admin') { navigate('/admin'); return; }
    if (s === 'about') {
      if (currentSection !== 'home') { if (setSection) setSection('home'); else navigate('/'); }
      setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), currentSection === 'home' ? 0 : 80);
      return;
    }
    if (setSection) setSection(s);
    else navigate('/?section=' + s);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  const isActive = (s) => s === currentSection ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <span className="logo" style={{ cursor: 'pointer' }} onClick={() => goTo('home')}>
          <span className="logo-text">ATHEER</span>
        </span>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <span className={`nav-item ${isActive('home')}`} onClick={() => goTo('home')}>{t('nav.home')}</span>
          <span className={`nav-item ${isActive('shop')}`} onClick={() => goTo('shop')}>{t('nav.shop')}</span>
          <span className={`nav-item ${isActive('cart')}`} onClick={() => goTo('cart')}>{t('nav.cart')}</span>
          <span className={`nav-item ${isActive('about')}`} onClick={() => goTo('about')}><Info size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {t('nav.about')}</span>
          <span className={`nav-item text-gold ${isActive('offers')}`} onClick={() => goTo('offers')}>{t('nav.offers')}</span>
        </div>

        <div className="nav-actions">
          <span className="action-icon" onClick={() => goTo('cart')} style={{ position: 'relative', cursor: 'pointer' }} title="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </span>

          <div className="lang-switcher">
            <Globe size={18} className="text-muted" />
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="lang-select"
            >
              <option value="ar">AR</option>
              <option value="en">EN</option>
            </select>
          </div>

          <span className="action-icon admin-icon" title={isAdmin ? 'Admin' : 'Login'} onClick={() => goTo(isAdmin ? 'admin' : 'login')}>
            <Shield size={20} />
          </span>

          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
