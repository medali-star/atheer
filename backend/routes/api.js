const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const pool = require('../db');
const cache = require('../cache');

const SECRET_KEY = 'super_secret_luxury_key';
const BASE_URL = '/uploads';
const DEFAULT_IMAGE = `${BASE_URL}/default-perfume.svg`;

const verifyToken = (req, res, next) => {
  const bearerHeader = req.headers['authorization'];
  if (typeof bearerHeader !== 'undefined') {
    const bearer = bearerHeader.split(' ');
    jwt.verify(bearer[1], SECRET_KEY, (err, authData) => {
      if (err) return res.sendStatus(403);
      req.authData = authData;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// ─── AUTH ───
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM admins WHERE username = ?', [username]);
    if (rows.length > 0) {
      const match = await bcrypt.compare(password, rows[0].password);
      if (match) {
        const token = jwt.sign({ user: 'admin' }, SECRET_KEY, { expiresIn: '2h' });
        return res.json({ token });
      }
    }
    res.status(401).json({ error: 'Identifiants incorrects / Invalid credentials' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── PRODUCTS ───
router.get('/products', async (req, res) => {
  try {
    let products = cache.get('all_products');
    if (!products) {
      const [rows] = await pool.query('SELECT * FROM products ORDER BY id');
      products = rows;
      cache.set('all_products', products);
    }
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/products/search', async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (q) {
      sql += ' AND (name LIKE ? OR nameAr LIKE ?)';
      params.push(`%${q}%`, `%${q}%`);
    }
    if (category) {
      sql += ' AND (category = ? OR categoryAr = ?)';
      params.push(category, category);
    }
    if (minPrice) {
      sql += ' AND price >= ?';
      params.push(parseFloat(minPrice));
    }
    if (maxPrice) {
      sql += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }
    sql += ' ORDER BY id';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/categories', async (req, res) => {
  try {
    let cats = cache.get('categories');
    if (!cats) {
      const [rows] = await pool.query('SELECT DISTINCT category, categoryAr FROM products ORDER BY category');
      cats = { en: rows.map(r => r.category), ar: rows.map(r => r.categoryAr) };
      cache.set('categories', cats);
    }
    res.json(cats);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/admin/products', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const { name, nameAr, price } = req.body;
    if (!name || !price) return res.status(400).json({ error: 'Name and price are required' });

    const image = req.file ? `${BASE_URL}/${req.file.filename}` : DEFAULT_IMAGE;
    const [result] = await pool.query(
      'INSERT INTO products (name, nameAr, price, image, rating, reviews, category, categoryAr) VALUES (?, ?, ?, ?, 5.0, 0, ?, ?)',
      [name, nameAr || name, parseFloat(price), image, '', '']
    );
    cache.del('all_products');
    cache.del('categories');
    res.status(201).json({ message: 'Product added', data: { id: result.insertId, name, nameAr, price, image } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/admin/products/:id', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const { name, nameAr, price } = req.body;
    if (!name || !price) return res.status(400).json({ error: 'Name and price are required' });

    let sql = 'UPDATE products SET name=?, nameAr=?, price=?';
    const params = [name, nameAr || name, parseFloat(price)];

    if (req.file) {
      sql += ', image=?';
      params.push(`${BASE_URL}/${req.file.filename}`);
    }
    sql += ' WHERE id=?';
    params.push(productId);

    const [result] = await pool.query(sql, params);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });

    cache.del('all_products');
    res.json({ message: 'Product updated' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/admin/products/:id', verifyToken, async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    await pool.query('DELETE FROM collection_products WHERE productId=?', [productId]);
    const [result] = await pool.query('DELETE FROM products WHERE id=?', [productId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    cache.del('all_products');
    cache.del('categories');
    cache.del('all_collections');
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── COLLECTIONS ───
router.get('/collections', async (req, res) => {
  try {
    let collections = cache.get('all_collections');
    if (!collections) {
      const [cols] = await pool.query('SELECT * FROM collections ORDER BY id');
      collections = [];
      for (const col of cols) {
        const [prods] = await pool.query(
          'SELECT p.* FROM products p JOIN collection_products cp ON p.id = cp.productId WHERE cp.collectionId = ?',
          [col.id]
        );
        collections.push({ ...col, products: prods, productIds: prods.map(p => p.id) });
      }
      cache.set('all_collections', collections);
    }
    res.json(collections);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/admin/collections', verifyToken, async (req, res) => {
  try {
    const { name, nameAr, description, descriptionAr, productIds, collectionPrice } = req.body;
    if (!name || !productIds || productIds.length < 2) {
      return res.status(400).json({ error: 'Name and at least 2 products required' });
    }

    const [prods] = await pool.query('SELECT * FROM products WHERE id IN (?)', [productIds]);
    if (prods.length < 2) return res.status(400).json({ error: 'Invalid product IDs' });

    const originalPrice = prods.reduce((sum, p) => sum + parseFloat(p.price), 0);
    const cp = collectionPrice || originalPrice;
    const discount = Math.round((1 - cp / originalPrice) * 100);

    const [result] = await pool.query(
      'INSERT INTO collections (name, nameAr, description, descriptionAr, originalPrice, collectionPrice, discount) VALUES (?,?,?,?,?,?,?)',
      [name, nameAr || name, description || '', descriptionAr || '', originalPrice, cp, discount]
    );

    const colId = result.insertId;
    for (const pid of productIds) {
      await pool.query('INSERT INTO collection_products (collectionId, productId) VALUES (?,?)', [colId, pid]);
    }

    cache.del('all_collections');
    res.status(201).json({ message: 'Collection created', data: { id: colId, name, products: prods } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/admin/collections/:id', verifyToken, async (req, res) => {
  try {
    const colId = parseInt(req.params.id);
    const { name, nameAr, description, descriptionAr, productIds, collectionPrice } = req.body;

    const [existing] = await pool.query('SELECT * FROM collections WHERE id=?', [colId]);
    if (existing.length === 0) return res.status(404).json({ error: 'Not found' });

    if (name) await pool.query('UPDATE collections SET name=? WHERE id=?', [name, colId]);
    if (nameAr) await pool.query('UPDATE collections SET nameAr=? WHERE id=?', [nameAr, colId]);
    if (description !== undefined) await pool.query('UPDATE collections SET description=? WHERE id=?', [description, colId]);
    if (descriptionAr !== undefined) await pool.query('UPDATE collections SET descriptionAr=? WHERE id=?', [descriptionAr, colId]);

    if (productIds) {
      const [prods] = await pool.query('SELECT * FROM products WHERE id IN (?)', [productIds]);
      const originalPrice = prods.reduce((sum, p) => sum + parseFloat(p.price), 0);
      await pool.query('UPDATE collections SET originalPrice=?, discount=? WHERE id=?', [originalPrice, collectionPrice ? Math.round((1 - collectionPrice / originalPrice) * 100) : 0, colId]);
      if (collectionPrice) await pool.query('UPDATE collections SET collectionPrice=? WHERE id=?', [collectionPrice, colId]);
      await pool.query('DELETE FROM collection_products WHERE collectionId=?', [colId]);
      for (const pid of productIds) {
        await pool.query('INSERT INTO collection_products (collectionId, productId) VALUES (?,?)', [colId, pid]);
      }
    }

    cache.del('all_collections');
    res.json({ message: 'Collection updated' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/admin/collections/:id', verifyToken, async (req, res) => {
  try {
    const colId = parseInt(req.params.id);
    await pool.query('DELETE FROM collection_products WHERE collectionId=?', [colId]);
    const [result] = await pool.query('DELETE FROM collections WHERE id=?', [colId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    cache.del('all_collections');
    res.json({ message: 'Collection deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── ORDER CLEANUP (auto-delete after 1 week) ───
const cleanupOldOrders = async () => {
  try {
    const [result] = await pool.query(
      "DELETE FROM orders WHERE createdAt < DATE_SUB(NOW(), INTERVAL 7 DAY)"
    );
    if (result.affectedRows > 0) {
      console.log(`Cleaned up ${result.affectedRows} old order(s)`);
      cache.del('all_orders');
    }
  } catch (err) {
    console.error('Order cleanup error:', err.message);
  }
};

// ─── ORDERS ───
router.post('/orders', async (req, res) => {
  try {
    const { items, whatsapp, total } = req.body;
    if (!items || !items.length || !whatsapp) {
      return res.status(400).json({ error: 'Cart items and WhatsApp number are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO orders (items, whatsapp, total, status) VALUES (?, ?, ?, ?)',
      [JSON.stringify(items), whatsapp, total || 0, 'new']
    );
    cleanupOldOrders();
    res.status(201).json({ message: 'Order placed', order: { id: result.insertId, items, whatsapp, total, status: 'new' } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/admin/orders', verifyToken, async (req, res) => {
  try {
    await cleanupOldOrders();
    let orders = cache.get('all_orders');
    if (!orders) {
      const [rows] = await pool.query('SELECT * FROM orders ORDER BY createdAt DESC');
      orders = rows.map(r => ({ ...r, items: typeof r.items === 'string' ? JSON.parse(r.items) : r.items }));
      cache.set('all_orders', orders);
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
