import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingBag, Percent } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Collections = () => {
  const { i18n } = useTranslation();
  const { addItem } = useCart();
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await fetch('/api/collections');
        const data = await response.json();
        setCollections(data);
      } catch (error) {
        console.error('Error fetching collections:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCollections();
  }, []);

  const addCollectionToCart = (collection) => {
    collection.products.forEach(product => addItem(product));
  };

  const productColors = [
    { hue: 35, bg: 'linear-gradient(135deg, #2a1f0e, #1a1508)' },
    { hue: 280, bg: 'linear-gradient(135deg, #1e1128, #150d1f)' },
    { hue: 200, bg: 'linear-gradient(135deg, #0e1f2a, #08151a)' },
    { hue: 0, bg: 'linear-gradient(135deg, #2a0e0e, #1a0808)' },
    { hue: 340, bg: 'linear-gradient(135deg, #2a0e1f, #1a0815)' },
    { hue: 120, bg: 'linear-gradient(135deg, #0e1a0e, #081508)' },
  ];

  const getProductStyle = (id) => {
    const c = productColors[(id - 1) % productColors.length];
    return { filter: `hue-rotate(${c.hue}deg)` };
  };

  const getProductBg = (id) => {
    return productColors[(id - 1) % productColors.length].bg;
  };

  if (loading) {
    return (
      <section id="collections" className="best-sellers" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container"><p style={{ textAlign: 'center', color: 'var(--primary-gold)' }}>Loading collections...</p></div>
      </section>
    );
  }

  if (collections.length === 0) return null;

  return (
    <section id="collections" className="best-sellers" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-title">
          <h2>Curated Collections</h2>
          <p>Exclusive sets at special prices. Discover your perfect fragrance组合.</p>
        </div>

        <div className="products-grid">
          {collections.map(collection => (
            <div key={collection.id} className="product-card collection-card" style={{ position: 'relative' }}>
              {collection.discount > 0 && (
                <div style={{
                  position: 'absolute', top: '12px', left: '12px', zIndex: 2,
                  backgroundColor: '#ef5350', color: 'white',
                  padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px'
                }}>
                  <Percent size={14} /> {collection.discount}% OFF
                </div>
              )}
              <div className="product-image-wrapper" style={{ height: 'auto', minHeight: '200px', flexDirection: 'column', gap: '0.5rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  {collection.products.map(product => (
                    <div key={product.id} style={{ textAlign: 'center' }}>
                      <div style={{ ...getProductStyle(product.id), borderRadius: 'var(--radius-md)', padding: '4px', background: getProductBg(product.id) }}>
                        <img src={product.image} alt={product.name} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>{i18n.language === 'ar' ? product.nameAr : product.name}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)', textDecoration: 'line-through', fontSize: '1rem' }}>{collection.originalPrice} UM</span>
                  <span style={{ color: 'var(--primary-gold)', fontSize: '1.5rem', fontWeight: 700 }}>{collection.collectionPrice} UM</span>
                </div>
                <button className="add-to-cart-btn" style={{ opacity: 1, transform: 'none', position: 'relative', bottom: 'auto', right: 'auto' }} onClick={() => addCollectionToCart(collection)}>
                  <ShoppingBag size={20} />
                </button>
              </div>
              <div className="product-info">
                <h3>{i18n.language === 'ar' ? collection.nameAr : collection.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  {i18n.language === 'ar' ? collection.descriptionAr : collection.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
