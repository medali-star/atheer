import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, PlusCircle, Save, X, ShoppingBag, Phone, Package, Layers, Trash2, Percent } from 'lucide-react';
import './Admin.css';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [collections, setCollections] = useState([]);
  const [status, setStatus] = useState('');
  const [activeTab, setActiveTab] = useState('products');

  // State for Add New Product
  const [formData, setFormData] = useState({ name: '', nameAr: '', price: '' });
  const [image, setImage] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  // State for Edit Product
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: '', nameAr: '', price: '' });
  const [editImage, setEditImage] = useState(null);

  // State for Collection
  const [colForm, setColForm] = useState({ name: '', nameAr: '', description: '', descriptionAr: '', productIds: [], collectionPrice: '' });
  const [isAddingCol, setIsAddingCol] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem('adminToken');

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
    } catch {
      console.error('Error fetching products');
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/admin/orders', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch {
      console.error('Error fetching orders');
    }
  };

  const fetchCollections = async () => {
    try {
      const response = await fetch('/api/collections');
      if (response.ok) {
        const data = await response.json();
        setCollections(data);
      }
    } catch {
      console.error('Error fetching collections');
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const [prodRes, orderRes, colRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/admin/orders', {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch('/api/collections')
        ]);
        const prodData = await prodRes.json();
        setProducts(prodData);
        if (orderRes.ok) {
          const orderData = await orderRes.json();
          setOrders(orderData);
        }
        if (colRes.ok) {
          const colData = await colRes.json();
          setCollections(colData);
        }
      } catch {
        console.error('Error loading data');
      }
    };
    loadData();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this product permanently?')) return;
    try {
      const response = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        setStatus('Product deleted.');
        fetchProducts();
      } else if (response.status === 401 || response.status === 403) {
        setStatus('Session expired.');
        setTimeout(() => handleLogout(), 2000);
      } else {
        setStatus('Error deleting product.');
      }
    } catch {
      setStatus('Error deleting product.');
    }
  };

  // --- Add Product Handlers ---
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setStatus('Uploading...');

    const data = new FormData();
    data.append('name', formData.name);
    data.append('nameAr', formData.nameAr);
    data.append('price', formData.price);
    if (image) data.append('image', image);

    try {
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: data
      });

      if (response.ok) {
        setStatus('Product added successfully!');
        setFormData({ name: '', nameAr: '', price: '' });
        setImage(null);
        setIsAdding(false);
        fetchProducts(); // Refresh list
      } else if (response.status === 401 || response.status === 403) {
        setStatus('Session expired. Please login again.');
        setTimeout(() => handleLogout(), 2000);
      } else {
        setStatus('Error adding product.');
      }
    } catch {
      setStatus('Error adding product.');
    }
  };

  // --- Edit Product Handlers ---
  const startEditing = (product) => {
    setEditingId(product.id);
    setEditData({ name: product.name, nameAr: product.nameAr, price: product.price });
    setEditImage(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditData({ name: '', nameAr: '', price: '' });
    setEditImage(null);
  };

  const handleEditSubmit = async (id) => {
    setStatus('Updating...');
    const data = new FormData();
    data.append('name', editData.name);
    data.append('nameAr', editData.nameAr);
    data.append('price', editData.price);
    if (editImage) data.append('image', editImage);

    try {
      const response = await fetch(`/api/admin/products/${id}`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}` 
        },
        body: data
      });

      if (response.ok) {
        setStatus('Product updated successfully!');
        setEditingId(null);
        fetchProducts(); // Refresh list
      } else if (response.status === 401 || response.status === 403) {
        setStatus('Session expired. Please login again.');
        setTimeout(() => handleLogout(), 2000);
      } else {
        setStatus('Error updating product.');
      }
    } catch {
      setStatus('Error updating product.');
    }
  };

  // --- Collection Handlers ---
  const toggleColProduct = (id) => {
    setColForm(prev => ({
      ...prev,
      productIds: prev.productIds.includes(id)
        ? prev.productIds.filter(pid => pid !== id)
        : [...prev.productIds, id]
    }));
  };

  const handleCollectionSubmit = async (e) => {
    e.preventDefault();
    setStatus('Creating collection...');
    try {
      const response = await fetch('/api/admin/collections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ ...colForm, collectionPrice: parseFloat(colForm.collectionPrice) || 0 })
      });
      if (response.ok) {
        setStatus('Collection created successfully!');
        setColForm({ name: '', nameAr: '', description: '', descriptionAr: '', productIds: [], collectionPrice: '' });
        setIsAddingCol(false);
        fetchCollections();
      } else if (response.status === 401 || response.status === 403) {
        setStatus('Session expired.');
        setTimeout(() => handleLogout(), 2000);
      } else {
        setStatus('Error creating collection.');
      }
    } catch {
      setStatus('Error creating collection.');
    }
  };

  const handleDeleteCollection = async (id) => {
    if (!confirm('Delete this collection?')) return;
    try {
      const response = await fetch(`/api/admin/collections/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        setStatus('Collection deleted.');
        fetchCollections();
      }
    } catch {
      setStatus('Error deleting collection.');
    }
  };

  return (
    <div className="container admin-page">
      <div className="section-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Admin Dashboard</h2>
          <p>Manage your luxury perfumes and view orders.</p>
        </div>
        <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
          Logout
        </button>
      </div>

      {status && <div className={`status-message ${status.includes('success') ? 'success' : 'error'}`}>{status}</div>}

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
        <button onClick={() => setActiveTab('products')} style={{
          background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.75rem 1.5rem',
          color: activeTab === 'products' ? 'var(--primary-gold)' : 'var(--text-muted)',
          borderBottom: activeTab === 'products' ? '2px solid var(--primary-gold)' : '2px solid transparent',
          fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem'
        }}>
          <Package size={20} /> Products
        </button>
        <button onClick={() => { setActiveTab('orders'); fetchOrders(); }} style={{
          background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.75rem 1.5rem',
          color: activeTab === 'orders' ? 'var(--primary-gold)' : 'var(--text-muted)',
          borderBottom: activeTab === 'orders' ? '2px solid var(--primary-gold)' : '2px solid transparent',
          fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem'
        }}>
          <ShoppingBag size={20} /> Orders {orders.length > 0 && <span style={{ backgroundColor: 'var(--primary-gold)', color: 'var(--bg-main)', borderRadius: '50%', width: '22px', height: '22px', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{orders.length}</span>}
        </button>
        <button onClick={() => { setActiveTab('collections'); fetchCollections(); }} style={{
          background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.75rem 1.5rem',
          color: activeTab === 'collections' ? 'var(--primary-gold)' : 'var(--text-muted)',
          borderBottom: activeTab === 'collections' ? '2px solid var(--primary-gold)' : '2px solid transparent',
          fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem'
        }}>
          <Layers size={20} /> Collections
        </button>
      </div>

      {activeTab === 'orders' ? (
        /* ─── ORDERS TAB ─── */
        <div className="admin-orders-section">
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-gold)' }}>Received Orders</h3>
          {orders.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No orders yet.</p>
          ) : (
            <div className="orders-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {orders.map(order => (
                <div key={order.id} style={{
                  backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)', padding: '1.5rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      Order #{String(order.id).slice(-6)} • {new Date(order.createdAt).toLocaleString()}
                    </span>
                    <span style={{
                      backgroundColor: 'rgba(212, 175, 55, 0.15)', color: 'var(--primary-gold)',
                      padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)',
                      fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase'
                    }}>{order.status}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', padding: '0.75rem', backgroundColor: 'rgba(37, 211, 102, 0.1)', borderRadius: 'var(--radius-md)' }}>
                    <Phone size={18} color="#25D366" />
                    <a href={`https://wa.me/222${order.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', fontWeight: 600, textDecoration: 'none' }}>
                      +222 {order.whatsapp}
                    </a>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {order.items.map(item => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: 'var(--radius-sm)' }} />
                          <span>{item.name} x{item.qty}</span>
                        </div>
                        <span style={{ color: 'var(--primary-gold)', fontWeight: 600 }}>{item.price * item.qty} UM</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                    <span style={{ fontWeight: 600 }}>Total</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-gold)' }}>{order.total} UM</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : activeTab === 'collections' ? (
        /* ─── COLLECTIONS TAB ─── */
        <div className="admin-collections-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ color: 'var(--primary-gold)' }}>Curated Collections</h3>
            <button onClick={() => setIsAddingCol(!isAddingCol)} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              {isAddingCol ? <X size={20} /> : <PlusCircle size={20} />}
              <span style={{ marginLeft: '8px' }}>{isAddingCol ? 'Cancel' : 'New Collection'}</span>
            </button>
          </div>

          {isAddingCol && (
            <div className="admin-form-container" style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-gold)' }}>Create Collection</h3>
              <form onSubmit={handleCollectionSubmit} className="admin-form">
                <div className="input-group">
                  <label className="input-label">Collection Name (English)</label>
                  <input type="text" className="input-field" required value={colForm.name} onChange={e => setColForm({...colForm, name: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Collection Name (Arabic)</label>
                  <input type="text" className="input-field" required value={colForm.nameAr} onChange={e => setColForm({...colForm, nameAr: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Description (English)</label>
                  <input type="text" className="input-field" value={colForm.description} onChange={e => setColForm({...colForm, description: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Description (Arabic)</label>
                  <input type="text" className="input-field" value={colForm.descriptionAr} onChange={e => setColForm({...colForm, descriptionAr: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Select Products (2 or more)</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {products.map(p => (
                      <label key={p.id} style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.5rem', backgroundColor: colForm.productIds.includes(p.id) ? 'rgba(212,175,55,0.15)' : 'var(--bg-secondary)',
                        border: colForm.productIds.includes(p.id) ? '1px solid var(--primary-gold)' : '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: '0.85rem'
                      }}>
                        <input type="checkbox" checked={colForm.productIds.includes(p.id)} onChange={() => toggleColProduct(p.id)} style={{ accentColor: 'var(--primary-gold)' }} />
                        {p.name} ({p.price} UM)
                      </label>
                    ))}
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Collection Price (UM) <small style={{ color: 'var(--text-muted)' }}>— leave empty for no discount</small></label>
                  <input type="text" inputMode="decimal" className="input-field" value={colForm.collectionPrice} onChange={e => setColForm({...colForm, collectionPrice: e.target.value})} placeholder="0" />
                </div>
                <button type="submit" className="btn btn-primary" disabled={colForm.productIds.length < 2}>Create Collection</button>
              </form>
            </div>
          )}

          {collections.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No collections yet. Create your first collection!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {collections.map(col => (
                <div key={col.id} style={{
                  backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)', padding: '1.5rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ color: 'var(--primary-gold)', margin: '0 0 0.25rem' }}>{col.name}</h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>{col.description}</p>
                    </div>
                    <button onClick={() => handleDeleteCollection(col.id)} className="action-btn" style={{ color: '#ef5350' }} title="Delete collection">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', alignItems: 'center' }}>
                    {col.products && col.products.map(p => (
                      <div key={p.id} style={{ textAlign: 'center' }}>
                        <img src={p.image} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{p.name}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.75rem' }}>
                    <span style={{ color: 'var(--text-muted)', textDecoration: 'line-through' }}>{col.originalPrice} UM</span>
                    <span style={{ color: 'var(--primary-gold)', fontSize: '1.2rem', fontWeight: 700 }}>{col.collectionPrice} UM</span>
                    {col.discount > 0 && (
                      <span style={{ backgroundColor: '#ef5350', color: 'white', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <Percent size={12} /> -{col.discount}%
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ─── PRODUCTS TAB ─── */
        <>
          {/* Action Bar */}
          <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={() => setIsAdding(!isAdding)} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              {isAdding ? <X size={20} /> : <PlusCircle size={20} />} 
              <span style={{ marginLeft: '8px' }}>{isAdding ? 'Cancel' : 'Add New Product'}</span>
            </button>
          </div>

          {/* Add New Product Form */}
          {isAdding && (
            <div className="admin-form-container" style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-gold)' }}>Add New Product</h3>
              <form onSubmit={handleAddSubmit} className="admin-form">
                <div className="input-group">
                  <label className="input-label">Product Name (English)</label>
                  <input type="text" className="input-field" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Product Name (Arabic)</label>
                  <input type="text" className="input-field" required value={formData.nameAr} onChange={(e) => setFormData({...formData, nameAr: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Price (UM)</label>
                  <input type="text" inputMode="decimal" className="input-field" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} placeholder="0" />
                </div>
                <div className="input-group">
                  <label className="input-label">Product Image</label>
                  <input type="file" accept="image/*" className="input-field file-input" onChange={(e) => setImage(e.target.files[0])} required />
                </div>
                <button type="submit" className="btn btn-primary">Save Product</button>
              </form>
            </div>
          )}

          {/* Products List */}
          <div className="admin-products-list">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-gold)' }}>Existing Products</h3>
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name (EN)</th>
                    <th>Name (AR)</th>
                    <th>Price (UM)</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td><img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} /></td>
                      
                      {editingId === product.id ? (
                        <>
                          <td>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="input-field" 
                              style={{ padding: '0.25rem', width: '150px' }} 
                              onChange={e => setEditImage(e.target.files[0])} 
                            />
                          </td>
                          <td><input type="text" className="input-field" style={{ padding: '0.25rem' }} value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} /></td>
                          <td><input type="text" className="input-field" style={{ padding: '0.25rem' }} value={editData.nameAr} onChange={e => setEditData({...editData, nameAr: e.target.value})} /></td>
                          <td><input type="text" inputMode="decimal" className="input-field" style={{ padding: '0.25rem', width: '80px' }} value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})} /></td>
                          <td style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => handleEditSubmit(product.id)} className="action-btn save-btn"><Save size={18} /></button>
                            <button onClick={cancelEditing} className="action-btn cancel-btn"><X size={18} /></button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{product.name}</td>
                          <td>{product.nameAr}</td>
                          <td>{product.price}</td>
                          <td>
                            <button onClick={() => startEditing(product)} className="action-btn edit-btn"><Edit2 size={18} /></button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="action-btn" style={{ color: '#ef5350', marginLeft: '4px' }}><Trash2 size={18} /></button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', padding: '1rem' }}>No products found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
