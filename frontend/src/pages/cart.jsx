import { useState } from 'react';
import { Trash2, Minus, Plus, ShoppingBag, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';

const countries = [
  { code: '93', name: 'Afghanistan', flag: '🇦🇫' },
  { code: '355', name: 'Albania', flag: '🇦🇱' },
  { code: '213', name: 'Algeria', flag: '🇩🇿' },
  { code: '376', name: 'Andorra', flag: '🇦🇩' },
  { code: '244', name: 'Angola', flag: '🇦🇴' },
  { code: '54', name: 'Argentina', flag: '🇦🇷' },
  { code: '374', name: 'Armenia', flag: '🇦🇲' },
  { code: '61', name: 'Australia', flag: '🇦🇺' },
  { code: '43', name: 'Austria', flag: '🇦🇹' },
  { code: '994', name: 'Azerbaijan', flag: '🇦🇿' },
  { code: '973', name: 'Bahrain', flag: '🇧🇭' },
  { code: '880', name: 'Bangladesh', flag: '🇧🇩' },
  { code: '375', name: 'Belarus', flag: '🇧🇾' },
  { code: '32', name: 'Belgium', flag: '🇧🇪' },
  { code: '501', name: 'Belize', flag: '🇧🇿' },
  { code: '229', name: 'Benin', flag: '🇧🇯' },
  { code: '975', name: 'Bhutan', flag: '🇧🇹' },
  { code: '591', name: 'Bolivia', flag: '🇧🇴' },
  { code: '387', name: 'Bosnia & Herzegovina', flag: '🇧🇦' },
  { code: '267', name: 'Botswana', flag: '🇧🇼' },
  { code: '55', name: 'Brazil', flag: '🇧🇷' },
  { code: '673', name: 'Brunei', flag: '🇧🇳' },
  { code: '359', name: 'Bulgaria', flag: '🇧🇬' },
  { code: '226', name: 'Burkina Faso', flag: '🇧🇫' },
  { code: '257', name: 'Burundi', flag: '🇧🇮' },
  { code: '238', name: 'Cabo Verde', flag: '🇨🇻' },
  { code: '855', name: 'Cambodia', flag: '🇰🇭' },
  { code: '237', name: 'Cameroon', flag: '🇨🇲' },
  { code: '1', name: 'Canada', flag: '🇨🇦' },
  { code: '236', name: 'Central African Rep.', flag: '🇨🇫' },
  { code: '235', name: 'Chad', flag: '🇹🇩' },
  { code: '56', name: 'Chile', flag: '🇨🇱' },
  { code: '86', name: 'China', flag: '🇨🇳' },
  { code: '57', name: 'Colombia', flag: '🇨🇴' },
  { code: '269', name: 'Comoros', flag: '🇰🇲' },
  { code: '242', name: 'Congo', flag: '🇨🇬' },
  { code: '506', name: 'Costa Rica', flag: '🇨🇷' },
  { code: '385', name: 'Croatia', flag: '🇭🇷' },
  { code: '53', name: 'Cuba', flag: '🇨🇺' },
  { code: '357', name: 'Cyprus', flag: '🇨🇾' },
  { code: '420', name: 'Czech Republic', flag: '🇨🇿' },
  { code: '45', name: 'Denmark', flag: '🇩🇰' },
  { code: '253', name: 'Djibouti', flag: '🇩🇯' },
  { code: '1', name: 'Dominican Rep.', flag: '🇩🇴' },
  { code: '593', name: 'Ecuador', flag: '🇪🇨' },
  { code: '20', name: 'Egypt', flag: '🇪🇬' },
  { code: '503', name: 'El Salvador', flag: '🇸🇻' },
  { code: '240', name: 'Equatorial Guinea', flag: '🇬🇶' },
  { code: '291', name: 'Eritrea', flag: '🇪🇷' },
  { code: '372', name: 'Estonia', flag: '🇪🇪' },
  { code: '251', name: 'Ethiopia', flag: '🇪🇹' },
  { code: '679', name: 'Fiji', flag: '🇫🇯' },
  { code: '358', name: 'Finland', flag: '🇫🇮' },
  { code: '33', name: 'France', flag: '🇫🇷' },
  { code: '241', name: 'Gabon', flag: '🇬🇦' },
  { code: '220', name: 'Gambia', flag: '🇬🇲' },
  { code: '995', name: 'Georgia', flag: '🇬🇪' },
  { code: '49', name: 'Germany', flag: '🇩🇪' },
  { code: '233', name: 'Ghana', flag: '🇬🇭' },
  { code: '30', name: 'Greece', flag: '🇬🇷' },
  { code: '299', name: 'Greenland', flag: '🇬🇱' },
  { code: '502', name: 'Guatemala', flag: '🇬🇹' },
  { code: '224', name: 'Guinea', flag: '🇬🇳' },
  { code: '245', name: 'Guinea-Bissau', flag: '🇬🇼' },
  { code: '592', name: 'Guyana', flag: '🇬🇾' },
  { code: '509', name: 'Haiti', flag: '🇭🇹' },
  { code: '504', name: 'Honduras', flag: '🇭🇳' },
  { code: '852', name: 'Hong Kong', flag: '🇭🇰' },
  { code: '36', name: 'Hungary', flag: '🇭🇺' },
  { code: '354', name: 'Iceland', flag: '🇮🇸' },
  { code: '91', name: 'India', flag: '🇮🇳' },
  { code: '62', name: 'Indonesia', flag: '🇮🇩' },
  { code: '98', name: 'Iran', flag: '🇮🇷' },
  { code: '964', name: 'Iraq', flag: '🇮🇶' },
  { code: '353', name: 'Ireland', flag: '🇮🇪' },
  { code: '972', name: 'Israel', flag: '🇮🇱' },
  { code: '39', name: 'Italy', flag: '🇮🇹' },
  { code: '225', name: "Côte d'Ivoire", flag: '🇨🇮' },
  { code: '81', name: 'Japan', flag: '🇯🇵' },
  { code: '962', name: 'Jordan', flag: '🇯🇴' },
  { code: '7', name: 'Kazakhstan', flag: '🇰🇿' },
  { code: '254', name: 'Kenya', flag: '🇰🇪' },
  { code: '383', name: 'Kosovo', flag: '🇽🇰' },
  { code: '965', name: 'Kuwait', flag: '🇰🇼' },
  { code: '996', name: 'Kyrgyzstan', flag: '🇰🇬' },
  { code: '856', name: 'Laos', flag: '🇱🇦' },
  { code: '371', name: 'Latvia', flag: '🇱🇻' },
  { code: '961', name: 'Lebanon', flag: '🇱🇧' },
  { code: '266', name: 'Lesotho', flag: '🇱🇸' },
  { code: '231', name: 'Liberia', flag: '🇱🇷' },
  { code: '218', name: 'Libya', flag: '🇱🇾' },
  { code: '423', name: 'Liechtenstein', flag: '🇱🇮' },
  { code: '370', name: 'Lithuania', flag: '🇱🇹' },
  { code: '352', name: 'Luxembourg', flag: '🇱🇺' },
  { code: '853', name: 'Macau', flag: '🇲🇴' },
  { code: '261', name: 'Madagascar', flag: '🇲🇬' },
  { code: '265', name: 'Malawi', flag: '🇲🇼' },
  { code: '60', name: 'Malaysia', flag: '🇲🇾' },
  { code: '960', name: 'Maldives', flag: '🇲🇻' },
  { code: '223', name: 'Mali', flag: '🇲🇱' },
  { code: '356', name: 'Malta', flag: '🇲🇹' },
  { code: '222', name: 'Mauritania', flag: '🇲🇷' },
  { code: '230', name: 'Mauritius', flag: '🇲🇺' },
  { code: '52', name: 'Mexico', flag: '🇲🇽' },
  { code: '373', name: 'Moldova', flag: '🇲🇩' },
  { code: '377', name: 'Monaco', flag: '🇲🇨' },
  { code: '976', name: 'Mongolia', flag: '🇲🇳' },
  { code: '382', name: 'Montenegro', flag: '🇲🇪' },
  { code: '212', name: 'Morocco', flag: '🇲🇦' },
  { code: '258', name: 'Mozambique', flag: '🇲🇿' },
  { code: '95', name: 'Myanmar', flag: '🇲🇲' },
  { code: '264', name: 'Namibia', flag: '🇳🇦' },
  { code: '977', name: 'Nepal', flag: '🇳🇵' },
  { code: '31', name: 'Netherlands', flag: '🇳🇱' },
  { code: '64', name: 'New Zealand', flag: '🇳🇿' },
  { code: '505', name: 'Nicaragua', flag: '🇳🇮' },
  { code: '227', name: 'Niger', flag: '🇳🇪' },
  { code: '234', name: 'Nigeria', flag: '🇳🇬' },
  { code: '389', name: 'North Macedonia', flag: '🇲🇰' },
  { code: '47', name: 'Norway', flag: '🇳🇴' },
  { code: '968', name: 'Oman', flag: '🇴🇲' },
  { code: '92', name: 'Pakistan', flag: '🇵🇰' },
  { code: '970', name: 'Palestine', flag: '🇵🇸' },
  { code: '507', name: 'Panama', flag: '🇵🇦' },
  { code: '675', name: 'Papua New Guinea', flag: '🇵🇬' },
  { code: '595', name: 'Paraguay', flag: '🇵🇾' },
  { code: '51', name: 'Peru', flag: '🇵🇪' },
  { code: '63', name: 'Philippines', flag: '🇵🇭' },
  { code: '48', name: 'Poland', flag: '🇵🇱' },
  { code: '351', name: 'Portugal', flag: '🇵🇹' },
  { code: '974', name: 'Qatar', flag: '🇶🇦' },
  { code: '40', name: 'Romania', flag: '🇷🇴' },
  { code: '7', name: 'Russia', flag: '🇷🇺' },
  { code: '250', name: 'Rwanda', flag: '🇷🇼' },
  { code: '966', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '221', name: 'Senegal', flag: '🇸🇳' },
  { code: '381', name: 'Serbia', flag: '🇷🇸' },
  { code: '248', name: 'Seychelles', flag: '🇸🇨' },
  { code: '232', name: 'Sierra Leone', flag: '🇸🇱' },
  { code: '65', name: 'Singapore', flag: '🇸🇬' },
  { code: '421', name: 'Slovakia', flag: '🇸🇰' },
  { code: '386', name: 'Slovenia', flag: '🇸🇮' },
  { code: '252', name: 'Somalia', flag: '🇸🇴' },
  { code: '27', name: 'South Africa', flag: '🇿🇦' },
  { code: '82', name: 'South Korea', flag: '🇰🇷' },
  { code: '211', name: 'South Sudan', flag: '🇸🇸' },
  { code: '34', name: 'Spain', flag: '🇪🇸' },
  { code: '94', name: 'Sri Lanka', flag: '🇱🇰' },
  { code: '249', name: 'Sudan', flag: '🇸🇩' },
  { code: '597', name: 'Suriname', flag: '🇸🇷' },
  { code: '268', name: 'Eswatini', flag: '🇸🇿' },
  { code: '46', name: 'Sweden', flag: '🇸🇪' },
  { code: '41', name: 'Switzerland', flag: '🇸🇭' },
  { code: '963', name: 'Syria', flag: '🇸🇾' },
  { code: '886', name: 'Taiwan', flag: '🇹🇼' },
  { code: '992', name: 'Tajikistan', flag: '🇹🇯' },
  { code: '255', name: 'Tanzania', flag: '🇹🇿' },
  { code: '66', name: 'Thailand', flag: '🇹🇭' },
  { code: '228', name: 'Togo', flag: '🇹🇬' },
  { code: '676', name: 'Tonga', flag: '🇹🇴' },
  { code: '216', name: 'Tunisia', flag: '🇹🇳' },
  { code: '90', name: 'Turkey', flag: '🇹🇷' },
  { code: '993', name: 'Turkmenistan', flag: '🇹🇲' },
  { code: '256', name: 'Uganda', flag: '🇺🇬' },
  { code: '380', name: 'Ukraine', flag: '🇺🇦' },
  { code: '971', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: '44', name: 'United Kingdom', flag: '🇬🇧' },
  { code: '1', name: 'United States', flag: '🇺🇸' },
  { code: '598', name: 'Uruguay', flag: '🇺🇾' },
  { code: '998', name: 'Uzbekistan', flag: '🇺🇿' },
  { code: '678', name: 'Vanuatu', flag: '🇻🇺' },
  { code: '379', name: 'Vatican City', flag: '🇻🇦' },
  { code: '58', name: 'Venezuela', flag: '🇻🇪' },
  { code: '84', name: 'Vietnam', flag: '🇻🇳' },
  { code: '967', name: 'Yemen', flag: '🇾🇪' },
  { code: '260', name: 'Zambia', flag: '🇿🇲' },
  { code: '263', name: 'Zimbabwe', flag: '🇿🇼' },
];

const Cart = ({ onBack }) => {
  const { items, updateQty, removeItem, clearCart, totalPrice } = useCart();
  const [countryCode, setCountryCode] = useState('222');
  const [whatsapp, setWhatsapp] = useState('');
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullNumber = `${countryCode}${whatsapp}`;
    if (!whatsapp || items.length === 0) return;
    setSubmitting(true);
    setStatus('');

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, whatsapp: fullNumber, total: totalPrice })
      });

      if (response.ok) {
        setSubmitted(true);
        clearCart();
        setStatus('Order placed successfully! We will contact you on WhatsApp.');
      } else {
        setStatus('Error placing order. Please try again.');
      }
    } catch {
      setStatus('Server error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="container" style={{ padding: 'var(--spacing-3xl) 0', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h2>Thank You for Your Order!</h2>
        <p style={{ color: 'var(--text-muted)', margin: '1rem 0' }}>{status}</p>
        <span className="btn btn-primary" style={{ display: 'inline-flex', marginTop: '1rem', cursor: 'pointer' }} onClick={onBack}>Continue Shopping</span>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: 'var(--spacing-3xl) 0' }}>
      <div className="section-title">
        <h2><ShoppingBag size={28} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Shopping Cart</h2>
        <p>{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
      </div>

      {status && (
        <div className={`status-message ${status.includes('success') ? 'success' : 'error'}`} style={{ maxWidth: '600px', margin: '0 auto 1rem' }}>
          {status}
        </div>
      )}

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <ShoppingBag size={64} style={{ color: 'var(--text-muted)', opacity: 0.3, marginBottom: '1rem' }} />
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Your cart is empty</p>
          <span className="btn btn-primary" style={{ cursor: 'pointer' }} onClick={onBack}>Browse Perfumes</span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '700px', margin: '0 auto' }}>
          {items.map(item => (
            <div key={item.id} style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              backgroundColor: 'var(--bg-card)', padding: '1rem',
              borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)'
            }}>
              <div style={{ width: '70px', height: '70px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ color: 'var(--text-main)', margin: 0 }}>{item.name}</h4>
                <p style={{ color: 'var(--primary-gold)', fontWeight: 600, margin: '4px 0' }}>{item.price} UM</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-main)', width: '32px', height: '32px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Minus size={16} />
                </button>
                <span style={{ width: '30px', textAlign: 'center', fontWeight: 600 }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-main)', width: '32px', height: '32px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Plus size={16} />
                </button>
              </div>
              <div style={{ color: 'var(--primary-gold)', fontWeight: 600, minWidth: '80px', textAlign: 'right' }}>
                {item.price * item.qty} UM
              </div>
              <button onClick={() => removeItem(item.id)} style={{ background: 'transparent', border: 'none', color: '#ef5350', cursor: 'pointer', padding: '0.25rem' }}>
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          <div style={{
            backgroundColor: 'var(--bg-card)', padding: '1.5rem',
            borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)',
            marginTop: '1rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-main)', margin: 0 }}>Total</h3>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-gold)' }}>{totalPrice} UM</span>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="input-group">
                <label className="input-label">WhatsApp Number</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <select
                    value={countryCode}
                    onChange={e => setCountryCode(e.target.value)}
                    style={{
                      padding: '0.75rem', backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)',
                      color: 'var(--text-main)', fontFamily: 'inherit', cursor: 'pointer',
                      minWidth: '110px'
                    }}
                  >
                    {countries.map(c => (
                      <option key={c.code + c.name} value={c.code}>
                        {c.flag} +{c.code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Enter your number"
                    required
                    value={whatsapp}
                    onChange={e => setWhatsapp(e.target.value)}
                  />
                </div>
                <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                  We will contact you on this number to confirm your order
                </small>
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting || items.length === 0} style={{ width: '100%' }}>
                {submitting ? 'Submitting...' : <><Send size={18} /> Send Order via WhatsApp</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
