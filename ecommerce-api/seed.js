const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce_db';

const sampleProducts = [
  {
    name: 'Laptop ASUS VivoBook 14',
    description: 'Laptop ringan untuk produktivitas sehari-hari dengan prosesor Intel Core i5 generasi terbaru.',
    price: 8500000,
    discountPrice: 7999000,
    category: 'Elektronik',
    stock: 15,
    images: [{ url: 'https://picsum.photos/400/300?random=1', alt: 'Laptop ASUS' }],
    attributes: {
      processor: 'Intel Core i5-1235U',
      ram: '8GB DDR4',
      storage: '512GB SSD',
      display: '14 inch FHD',
      os: 'Windows 11 Home',
      weight: '1.5kg',
    },
    tags: ['laptop', 'asus', 'vivobook', 'elektronik', 'komputer'],
    rating: { average: 4.5, count: 128 },
    seller: { name: 'TechStore Official', location: 'Jakarta' },
  },
  {
    name: 'Kemeja Batik Pria Modern',
    description: 'Kemeja batik pria dengan motif kontemporer, cocok untuk formal maupun kasual.',
    price: 185000,
    discountPrice: null,
    category: 'Fashion',
    stock: 50,
    images: [{ url: 'https://picsum.photos/400/300?random=2', alt: 'Kemeja Batik' }],
    attributes: {
      material: 'Katun Premium',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      color: ['Biru Navy', 'Cokelat Sogan', 'Hijau Tosca'],
      motif: 'Parang Modern',
      care: 'Cuci tangan, jemur terbalik',
    },
    tags: ['kemeja', 'batik', 'pria', 'fashion', 'formal'],
    rating: { average: 4.8, count: 256 },
    seller: { name: 'BatikNusantara', location: 'Solo' },
  },
  {
    name: 'Mie Instan Ayam Bawang (40 Pack)',
    description: 'Mie instan favorit dengan bumbu ayam bawang yang khas. Hemat dengan pembelian 40 pack.',
    price: 95000,
    discountPrice: 85000,
    category: 'Makanan',
    stock: 200,
    images: [{ url: 'https://picsum.photos/400/300?random=3', alt: 'Mie Instan' }],
    attributes: {
      berat: '75g per bungkus',
      jumlah: '40 bungkus',
      expired: '12 bulan',
      halal: true,
      kalori: '350 kkal per sajian',
    },
    tags: ['mie', 'instan', 'makanan', 'sembako', 'hemat'],
    rating: { average: 4.6, count: 1024 },
    seller: { name: 'GrosirMakanan88', location: 'Surabaya' },
  },
  {
    name: 'Sepatu Lari Nike Air Max 270',
    description: 'Sepatu lari dengan teknologi Air Max yang memberikan kenyamanan optimal untuk berlari jarak jauh.',
    price: 1850000,
    discountPrice: 1599000,
    category: 'Olahraga',
    stock: 30,
    images: [{ url: 'https://picsum.photos/400/300?random=4', alt: 'Nike Air Max' }],
    attributes: {
      brand: 'Nike',
      model: 'Air Max 270',
      ukuran: ['39', '40', '41', '42', '43', '44'],
      warna: ['Putih Hitam', 'Abu-abu', 'Biru Navy'],
      teknologi: 'Nike Air Unit',
      gender: 'Unisex',
      material_upper: 'Mesh Breathable',
    },
    tags: ['sepatu', 'nike', 'lari', 'olahraga', 'sneakers'],
    rating: { average: 4.7, count: 512 },
    seller: { name: 'NikeOfficialID', location: 'Bandung' },
  },
  {
    name: 'Serum Vitamin C Brightening',
    description: 'Serum wajah dengan kandungan Vitamin C 15% untuk mencerahkan dan meratakan warna kulit.',
    price: 125000,
    discountPrice: null,
    category: 'Kecantikan',
    stock: 80,
    images: [{ url: 'https://picsum.photos/400/300?random=5', alt: 'Serum Vitamin C' }],
    attributes: {
      volume: '30ml',
      kandungan_utama: 'Vitamin C 15%, Niacinamide 5%',
      jenis_kulit: ['Normal', 'Berminyak', 'Kombinasi'],
      bpom: 'NA18221234567',
      cara_pakai: 'Oleskan 2-3 tetes pada wajah bersih, pagi dan malam',
      cruelty_free: true,
    },
    tags: ['serum', 'vitamin c', 'skincare', 'kecantikan', 'brightening'],
    rating: { average: 4.9, count: 2048 },
    seller: { name: 'BeautyLab Indonesia', location: 'Jakarta' },
  },
  {
    name: 'Rice Cooker Philips HD3132 3L',
    description: 'Rice cooker kapasitas 3 liter dengan fitur keep warm otomatis, cocok untuk keluarga.',
    price: 450000,
    discountPrice: 399000,
    category: 'Rumah Tangga',
    stock: 25,
    images: [{ url: 'https://picsum.photos/400/300?random=6', alt: 'Rice Cooker Philips' }],
    attributes: {
      brand: 'Philips',
      model: 'HD3132',
      kapasitas: '3 Liter',
      daya: '400 Watt',
      voltase: '220V',
      fitur: ['Auto Keep Warm', 'Non-stick inner pot', 'Steam basket'],
      garansi: '2 Tahun',
      dimensi: '29.5 x 26 x 27.5 cm',
    },
    tags: ['rice cooker', 'philips', 'dapur', 'elektronik', 'rumah tangga'],
    rating: { average: 4.6, count: 789 },
    seller: { name: 'ElektronikMurah', location: 'Medan' },
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Terhubung ke MongoDB');

    // Hapus data lama
    await Product.deleteMany({});
    console.log('🗑️  Data lama dihapus');

    // Insert data baru
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`🌱 Berhasil menambahkan ${inserted.length} produk`);

    console.log('\n📦 Daftar Produk:');
    inserted.forEach((p, i) => {
      console.log(`   ${i + 1}. [${p.category}] ${p.name} - Rp${p.price.toLocaleString('id-ID')}`);
    });

    await mongoose.disconnect();
    console.log('\n✅ Seeding selesai!');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedDatabase();