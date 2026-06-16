import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingBag, Star, Search, X, Filter, Trees, Sun, Moon, Flame, Flower2, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../components/BestSellers.css';

const categories = [
  { en: 'Woody', ar: 'خشبي' },
  { en: 'Amber', ar: 'عنبر' },
  { en: 'Oriental', ar: 'شرقي' },
  { en: 'Oud', ar: 'عود' },
  { en: 'Floral', ar: 'زهري' },
  { en: 'Signature', ar: 'سيغنتشر' },
];

const catIcons = { Woody: Trees, Amber: Sun, Oriental: Moon, Oud: Flame, Floral: Flower2, Signature: Award };

const Shop = () => {
  const { t, i18n } = useTranslation();
  const { addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    const init = async () => {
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
    init();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    const params = {};
    if (search.trim()) params.q = search.trim();
    if (selectedCat) params.category = selectedCat;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    const query = new URLSearchParams(params).toString();
    const url = query ? `/api/products/search?${query}` : '/api/products';
    fetch(url).then(r => r.json()).then(data => { setProducts(data); setLoading(false); }).catch(() => setLoading(false));
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCat('');
    setMinPrice('');
    setMaxPrice('');
    setLoading(true);
    fetch('/api/products').then(r => r.json()).then(data => { setProducts(data); setLoading(false); }).catch(() => setLoading(false));
  };

  const handleCategoryClick = (cat) => {
    const next = selectedCat === cat ? '' : cat;
    setSelectedCat(next);
    setLoading(true);
    const params = {};
    if (search.trim()) params.q = search.trim();
    if (next) params.category = next;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    const query = new URLSearchParams(params).toString();
    const url = query ? `/api/products/search?${query}` : '/api/products';
    fetch(url).then(r => r.json()).then(data => { setProducts(data); setLoading(false); }).catch(() => setLoading(false));
  };

  const hasActiveFilter = search || selectedCat || minPrice || maxPrice;

  return (
    <section className="best-sellers" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="section-title">
          <h2>{t('nav.shop')}</h2>
          <p>Explore our complete collection of luxury fragrances.</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ maxWidth: '500px', margin: '0 auto 1rem', display: 'flex', gap: '0.5rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder={i18n.language === 'ar' ? 'ابحث عن عطر...' : 'Search perfumes...'}
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)', color: 'var(--text-main)',
                fontFamily: 'inherit', fontSize: '0.95rem'
              }}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.25rem', minWidth: 'auto' }}>
            <Search size={18} />
          </button>
        </form>

        {/* Categories */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <Filter size={16} style={{ color: 'var(--text-muted)' }} />
          {categories.map(cat => {
            const Icon = catIcons[cat.en];
            return (
              <button
                key={cat.en}
                onClick={() => handleCategoryClick(cat.en)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.5rem 1.25rem',
                  backgroundColor: selectedCat === cat.en ? 'var(--primary-gold)' : 'var(--bg-card)',
                  color: selectedCat === cat.en ? 'var(--bg-main)' : 'var(--text-muted)',
                  border: selectedCat === cat.en ? '1px solid var(--primary-gold)' : '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  transition: 'all 0.2s',
                  fontFamily: 'inherit'
                }}
              >
                {Icon && <Icon size={14} />}
                {i18n.language === 'ar' ? cat.ar : cat.en}
              </button>
            );
          })}
        </div>

        {/* Price Filter */}
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Price</span>
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
              style={{
                width: '80px', padding: '0.5rem', backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)',
                color: 'var(--text-main)', fontFamily: 'inherit', fontSize: '0.85rem'
              }}
            />
            <span style={{ color: 'var(--text-muted)' }}>—</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
              style={{
                width: '80px', padding: '0.5rem', backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)',
                color: 'var(--text-main)', fontFamily: 'inherit', fontSize: '0.85rem'
              }}
            />
            <button onClick={handleSearch} className="btn btn-primary" style={{ padding: '0.5rem 1rem', minWidth: 'auto', fontSize: '0.85rem' }}>OK</button>
          </div>
          {hasActiveFilter && (
            <button onClick={clearFilters} style={{
              background: 'transparent', border: 'none', color: 'var(--text-muted)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem',
              fontSize: '0.85rem', fontFamily: 'inherit'
            }}>
              <X size={14} /> {i18n.language === 'ar' ? 'إلغاء التصفية' : 'Clear filters'}
            </button>
          )}
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--primary-gold)' }}>Loading products...</p>
        ) : products.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
            {i18n.language === 'ar' ? 'لا توجد منتجات مطابقة' : 'No products match your criteria.'}
          </p>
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

export default Shop;
