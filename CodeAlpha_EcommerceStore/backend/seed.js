const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');
const Product = require('./models/Product');

dotenv.config();

const categories = [
  { name: 'Electronics', slug: 'electronics', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', description: 'Latest gadgets and devices', status: 'active' },
  { name: 'Fashion', slug: 'fashion', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80', description: 'Modern clothing and accessories', status: 'active' },
  { name: 'Home Decor', slug: 'home-decor', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80', description: 'Stylish home essentials', status: 'active' },
  { name: 'Sports', slug: 'sports', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', description: 'Performance gear', status: 'active' },
  { name: 'Beauty', slug: 'beauty', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80', description: 'Premium beauty products', status: 'active' },
  { name: 'Books', slug: 'books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80', description: 'Inspiring reads', status: 'active' },
];

const productTemplates = [
  { title: 'Aurora Smart Watch', brand: 'Nova', price: 199, oldPrice: 249, discount: 20, stock: 25, rating: 4.7, reviewsCount: 184, featured: true, trending: true, bestSeller: true },
  { title: 'Lumen Wireless Headphones', brand: 'AudioX', price: 149, oldPrice: 199, discount: 25, stock: 18, rating: 4.8, reviewsCount: 210, featured: true, trending: false, bestSeller: true },
  { title: 'Vanta Laptop Sleeve', brand: 'CarryPro', price: 59, oldPrice: 79, discount: 25, stock: 40, rating: 4.4, reviewsCount: 67, featured: false, trending: true, bestSeller: false },
  { title: 'Cedar Urban Jacket', brand: 'Northline', price: 129, oldPrice: 169, discount: 24, stock: 22, rating: 4.6, reviewsCount: 122, featured: true, trending: false, bestSeller: false },
  { title: 'Studio Desk Lamp', brand: 'GlowLab', price: 89, oldPrice: 119, discount: 25, stock: 15, rating: 4.5, reviewsCount: 89, featured: false, trending: true, bestSeller: true },
  { title: 'Velocity Running Shoes', brand: 'SprintOne', price: 109, oldPrice: 139, discount: 22, stock: 20, rating: 4.7, reviewsCount: 156, featured: true, trending: true, bestSeller: true },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Category.deleteMany({});
  await Product.deleteMany({});

  const createdCategories = await Category.create(categories);
  const products = [];

  for (let i = 0; i < 30; i += 1) {
    const template = productTemplates[i % productTemplates.length];
    const category = createdCategories[i % createdCategories.length];
    products.push({
      title: `${template.title} ${i + 1}`,
      slug: `${template.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${i + 1}`,
      description: 'A premium product designed for everyday performance.',
      shortDescription: 'High quality and reliable design.',
      category: category._id,
      brand: template.brand,
      price: template.price + i,
      oldPrice: template.oldPrice + i,
      discount: template.discount,
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'],
      thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      stock: template.stock + i,
      sku: `SKU-${1000 + i}`,
      rating: template.rating,
      reviewsCount: template.reviewsCount + i,
      colors: ['Black', 'White'],
      sizes: ['M', 'L'],
      tags: ['new', 'premium'],
      specifications: { material: 'Premium' },
      featured: template.featured,
      trending: template.trending,
      bestSeller: template.bestSeller,
      status: 'published',
    });
  }

  await Product.create(products);
  console.log('Seed data inserted successfully');
  mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
