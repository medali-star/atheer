import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingBag, Star, Home, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './BestSellers.css';

const BestSellers = () => {
  const { t, i18n } = useTranslation();
  const { addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);
  const [, setSearchParams] = useSearchParams();

  const goTo = (section) => {
    setSearchParams(section === 'home' ? {} : { section });
    if (section === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section id="products" className="best-sellers">
      <div className="container">
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <span onClick={() => goTo('home')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s' }}>
            <Home size={16} /> {i18n.language === 'ar' ? 'الرئيسية' : 'Accueil'}
          </span>
          <span onClick={() => goTo('shop')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s' }}>
            <ShoppingBag size={16} /> {t('nav.shop')}
          </span>
        </div>
        <div className="section-title">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <Award size={32} style={{ color: 'var(--primary-gold)' }} />
          </div>
          <p style={{ color: 'var(--primary-gold)', fontSize: '1.1rem', fontWeight: 500 }}>
            {i18n.language === 'ar' ? 'عطورنا' : 'Our Parfums'}
          </p>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--primary-gold)' }}>Loading products...</p>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} />
                  <button className="add-to-cart-btn" onClick={() => { addItem(product); setAddedId(product.id); setTimeout(() => setAddedId(null), 1000); }}>
                    <ShoppingBag size={20} />
                  </button>
                  {addedId === product.id && <span className="added-feedback">✓</span>}
                </div>
                <div className="product-info">
                  <div className="product-rating">
                    <Star size={14} className="star-icon" fill="currentColor" />
                    <span>{product.rating}</span>
                    <span className="reviews-count">({product.reviews})</span>
                  </div>
                  <h3>{i18n.language === 'ar' ? product.nameAr : product.name}</h3>
                  <p className="product-price">
                    {product.price} {t('products.currency')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BestSellers;
