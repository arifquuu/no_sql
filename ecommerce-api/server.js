require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce_db';

// =====================
// MIDDLEWARE
// =====================
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// =====================
// DATABASE CONNECTION
// =====================
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB terhubung:', MONGODB_URI))
  .catch((err) => {
    console.error('❌ Gagal terhubung ke MongoDB:', err.message);
    process.exit(1);
  });

// =====================
// ROUTES
// =====================
app.use('/api/products', productRoutes);

// Root endpoint - API info
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: '🛍️ E-Commerce Product API',
    version: '1.0.0',
    author: 'Sistem E-Commerce MongoDB',
    endpoints: {
      products: {
        'GET /api/products': 'Ambil semua produk (support: ?page, ?limit, ?category, ?search, ?minPrice, ?maxPrice, ?sort)',
        'GET /api/products/stats': 'Statistik produk per kategori',
        'GET /api/products/:id': 'Ambil produk by ID',
        'POST /api/products': 'Tambah produk baru',
        'PUT /api/products/:id': 'Update produk',
        'PATCH /api/products/:id/stock': 'Update stok produk',
        'DELETE /api/products/:id': 'Hapus produk (soft delete)',
      },
    },
    database: 'MongoDB (NoSQL)',
    tech_stack: ['Node.js', 'Express.js', 'Mongoose', 'MongoDB'],
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    db: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} tidak ditemukan` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error', error: err.message });
});

// =====================
// START SERVER
// =====================
app.listen(PORT, () => {
  console.log(`\n🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📖 API Info: http://localhost:${PORT}/api`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
  console.log(`🛍️  Products: http://localhost:${PORT}/api/products\n`);
});

module.exports = app;