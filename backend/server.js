const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const apiRoutes = require('./routes/api');
const path = require('path');
const pool = require('./db');
const cache = require('./cache');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve uploaded files statically so the frontend can display them
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api', apiRoutes);

// Serve built frontend in production (mono-server mode)
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(frontendDist));

// SPA fallback: serve index.html for any non-API, non-file route
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'));
});

// Periodic cleanup of old orders (every 6 hours)
const cleanupOldOrders = async () => {
  try {
    const [result] = await pool.query(
      "DELETE FROM orders WHERE createdAt < DATE_SUB(NOW(), INTERVAL 7 DAY)"
    );
    if (result.affectedRows > 0) {
      console.log(`Auto-cleaned ${result.affectedRows} old order(s)`);
      cache.del('all_orders');
    }
  } catch (err) {
    console.error('Periodic cleanup error:', err.message);
  }
};
setInterval(cleanupOldOrders, 6 * 60 * 60 * 1000);
cleanupOldOrders(); // run once on startup

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
