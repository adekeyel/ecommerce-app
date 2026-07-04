// Run with: npm run seed   (populate)  |  npm run seed:destroy (wipe)
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

dotenv.config();
await connectDB();

const seedData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      isAdmin: true,
    });

    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
    });

    const categories = await Category.insertMany([
      { name: 'Electronics', slug: 'electronics' },
      { name: 'Clothing', slug: 'clothing' },
      { name: 'Home & Kitchen', slug: 'home-kitchen' },
    ]);

    await Product.insertMany([
      {
        name: 'Wireless Headphones',
        description: 'Noise-cancelling over-ear wireless headphones with 30hr battery life.',
        price: 89.99,
        category: categories[0]._id,
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        isFeatured: true,
      },
      {
        name: 'Smart Watch',
        description: 'Fitness tracking smart watch with heart-rate monitor and GPS.',
        price: 149.99,
        category: categories[0]._id,
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        isFeatured: true,
      },
      {
        name: 'Cotton T-Shirt',
        description: 'Soft, breathable 100% cotton t-shirt available in multiple colors.',
        price: 19.99,
        category: categories[1]._id,
        stock: 100,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
      },
      {
        name: 'Non-Stick Frying Pan',
        description: '12-inch non-stick frying pan, dishwasher safe.',
        price: 34.99,
        category: categories[2]._id,
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1584990347449-a5d9f800a783?w=500',
      },
    ]);

    console.log('Data imported successfully!');
    console.log(`Admin login -> email: admin@example.com | password: admin123`);
    process.exit();
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();
    console.log('Data destroyed successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  seedData();
}
