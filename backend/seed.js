const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const DB_NAME = 'atheer';

const CREATE_DB = `CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;
const USE_DB = `USE ${DB_NAME}`;

const TABLES = [
  `CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    nameAr VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(500) DEFAULT NULL,
    rating DECIMAL(2,1) DEFAULT 5.0,
    reviews INT DEFAULT 0,
    category VARCHAR(100) DEFAULT '',
    categoryAr VARCHAR(100) DEFAULT ''
  )`,
  `CREATE TABLE IF NOT EXISTS collections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    nameAr VARCHAR(255) NOT NULL,
    description TEXT,
    descriptionAr TEXT,
    originalPrice DECIMAL(10,2) DEFAULT 0,
    collectionPrice DECIMAL(10,2) DEFAULT 0,
    discount INT DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS collection_products (
    collectionId INT NOT NULL,
    productId INT NOT NULL,
    PRIMARY KEY (collectionId, productId),
    FOREIGN KEY (collectionId) REFERENCES collections(id) ON DELETE CASCADE,
    FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    items JSON NOT NULL,
    whatsapp VARCHAR(50) NOT NULL,
    total DECIMAL(10,2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'new',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
  )`,
];

const PRODUCTS = [
  { name: 'Assaf Wild Forest', nameAr: 'عساف ولد فورست', price: 150, image: '/uploads/perfume-gold.svg', rating: 4.9, reviews: 320, category: 'Woody', categoryAr: 'خشبي' },
  { name: 'Assaf Royal Amber', nameAr: 'عساف رويال عنبر', price: 180, image: '/uploads/perfume-amber.svg', rating: 5.0, reviews: 215, category: 'Amber', categoryAr: 'عنبر' },
  { name: 'Ibraq Midnight', nameAr: 'ابراق مد نايت', price: 190, image: '/uploads/perfume-midnight.svg', rating: 4.8, reviews: 156, category: 'Oriental', categoryAr: 'شرقي' },
  { name: 'Ibraq Golden Oud', nameAr: 'ابراق العود الذهبي', price: 250, image: '/uploads/perfume-oud.svg', rating: 4.9, reviews: 412, category: 'Oud', categoryAr: 'عود' },
  { name: 'Assaf Velvet Rose', nameAr: 'Assaf Velvet Rose', price: 160, image: '/uploads/perfume-rose.svg', rating: 4.7, reviews: 89, category: 'Floral', categoryAr: 'زهري' },
  { name: 'Ibraq Signature', nameAr: 'إبراق سيغنتشر', price: 280, image: '/uploads/perfume-signature.svg', rating: 5.0, reviews: 530, category: 'Signature', categoryAr: 'سيغنتشر' },
];

const COLLECTIONS = [
  {
    name: 'Luxury Discovery Set', nameAr: 'عرض اكتشاف الفخامة',
    description: 'Explore our finest fragrances in one exclusive set', descriptionAr: 'اكتشف أفضل عطورنا في مجموعة حصرية',
    productIds: [1, 2, 3, 4], collectionPrice: 300,
  },
];

async function seed() {
  let conn;
  try {
    conn = await mysql.createConnection({ host: 'localhost', user: 'root', password: '' });
    console.log('Connected to MySQL');

    await conn.query(CREATE_DB);
    console.log(`Database '${DB_NAME}' ready`);
    await conn.query(USE_DB);

    for (const sql of TABLES) {
      await conn.query(sql);
    }
    console.log('Tables created');

    const [[existing]] = await conn.query('SELECT COUNT(*) as cnt FROM products');
    if (existing.cnt === 0) {
      for (const p of PRODUCTS) {
        await conn.query(
          'INSERT INTO products (name, nameAr, price, image, rating, reviews, category, categoryAr) VALUES (?,?,?,?,?,?,?,?)',
          [p.name, p.nameAr, p.price, p.image, p.rating, p.reviews, p.category, p.categoryAr]
        );
      }
      console.log(`${PRODUCTS.length} products seeded`);
    } else {
      console.log('Products already exist, skipping');
    }

    const [[adminExists]] = await conn.query('SELECT COUNT(*) as cnt FROM admins');
    if (adminExists.cnt === 0) {
      const hash = await bcrypt.hash('Aa@20243434', 10);
      await conn.query('INSERT INTO admins (username, password) VALUES (?, ?)', ['medtijani', hash]);
      console.log('Admin user seeded (medtijani / Aa@20243434)');
    } else {
      console.log('Admin already exists, skipping');
    }

    const [[colExists]] = await conn.query('SELECT COUNT(*) as cnt FROM collections');
    if (colExists.cnt === 0) {
      for (const col of COLLECTIONS) {
        const [prods] = await conn.query('SELECT * FROM products WHERE id IN (?)', [col.productIds]);
        const originalPrice = prods.reduce((sum, p) => sum + parseFloat(p.price), 0);
        const discount = Math.round((1 - col.collectionPrice / originalPrice) * 100);
        const [result] = await conn.query(
          'INSERT INTO collections (name, nameAr, description, descriptionAr, originalPrice, collectionPrice, discount) VALUES (?,?,?,?,?,?,?)',
          [col.name, col.nameAr, col.description, col.descriptionAr, originalPrice, col.collectionPrice, discount]
        );
        for (const pid of col.productIds) {
          await conn.query('INSERT INTO collection_products (collectionId, productId) VALUES (?,?)', [result.insertId, pid]);
        }
      }
      console.log(`${COLLECTIONS.length} collections seeded`);
    } else {
      console.log('Collections already exist, skipping');
    }

    console.log('Seed complete!');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    if (conn) await conn.end();
    process.exit(0);
  }
}

seed();
