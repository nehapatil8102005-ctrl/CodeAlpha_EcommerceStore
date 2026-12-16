require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  { name: 'Wireless Headphones', description: 'Bluetooth headphones with deep bass and 20 hours battery.', price: 1499, image: 'https://picsum.photos/seed/headphones/400/300' },
  { name: 'Smart Watch', description: 'Fitness tracker with heart rate monitor and notifications.', price: 2499, image: 'https://picsum.photos/seed/watch/400/300' },
  { name: 'Backpack', description: 'Water resistant backpack with laptop compartment.', price: 899, image: 'https://picsum.photos/seed/backpack/400/300' },
  { name: 'Running Shoes', description: 'Lightweight and comfortable shoes for daily running.', price: 1999, image: 'https://picsum.photos/seed/shoes/400/300' },
  { name: 'Sunglasses', description: 'UV protected stylish sunglasses.', price: 599, image: 'https://picsum.photos/seed/sunglasses/400/300' },
  { name: 'Water Bottle', description: 'Steel insulated bottle, keeps drinks cold for 24 hours.', price: 449, image: 'https://picsum.photos/seed/bottle/400/300' },
  { name: 'Desk Lamp', description: 'LED desk lamp with adjustable brightness.', price: 799, image: 'https://picsum.photos/seed/lamp/400/300' },
  { name: 'Bluetooth Speaker', description: 'Portable speaker with powerful sound.', price: 1299, image: 'https://picsum.photos/seed/speaker/400/300' },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Sample products added');
    process.exit(0);
  })
  .catch((err) => {
    console.log('Error:', err.message);
    process.exit(1);
  });