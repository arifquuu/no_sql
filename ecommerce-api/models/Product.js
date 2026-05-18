const mongoose = require('mongoose');

// Schema fleksibel - inilah keunggulan MongoDB!
// Setiap produk bisa punya attributes berbeda (elektronik vs fashion)
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nama produk wajib diisi'],
      trim: true,
      maxlength: [200, 'Nama produk maksimal 200 karakter'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Deskripsi produk wajib diisi'],
    },
    price: {
      type: Number,
      required: [true, 'Harga produk wajib diisi'],
      min: [0, 'Harga tidak boleh negatif'],
    },
    discountPrice: {
      type: Number,
      default: null,
    },
    category: {
      type: String,
      required: [true, 'Kategori wajib diisi'],
      enum: ['Elektronik', 'Fashion', 'Makanan', 'Olahraga', 'Kecantikan', 'Rumah Tangga', 'Lainnya'],
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    images: [
      {
        url: String,
        alt: String,
      },
    ],
    // Flexible attributes - inilah kelebihan NoSQL!
    // Produk elektronik bisa punya: { watt: 60, voltage: 220 }
    // Produk fashion bisa punya: { size: ['S','M','L'], color: 'Merah' }
    attributes: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    tags: [String],
    rating: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    seller: {
      name: { type: String, required: true },
      location: { type: String },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // otomatis tambah createdAt & updatedAt
    versionKey: false,
  }
);

// Auto-generate slug sebelum save
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim() + '-' + Date.now();
  }
  next();
});

// Virtual field: apakah sedang diskon?
productSchema.virtual('isOnSale').get(function () {
  return this.discountPrice !== null && this.discountPrice < this.price;
});

// Virtual field: persentase diskon
productSchema.virtual('discountPercent').get(function () {
  if (!this.isOnSale) return 0;
  return Math.round(((this.price - this.discountPrice) / this.price) * 100);
});

productSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);