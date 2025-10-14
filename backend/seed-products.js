/*
Run this script inside the backend container or locally to seed products:
node seed-products.js
*/
const mongoose = require('mongoose');
const Product = require('./src/models/Product');
require('dotenv').config();
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/coffeecraze';
mongoose.connect(MONGO).then(async ()=>{
  await Product.deleteMany({});
  await Product.insertMany([
    { name: 'Espresso', price: 80, image: '' },
    { name: 'Cappuccino', price: 120, image: '' },
    { name: 'Latte', price: 140, image: '' },
    { name: 'Mocha', price: 150, image: '' }
  ]);
  console.log('seeded products');
  process.exit(0);
}).catch(e=>{ console.error(e); process.exit(1); });
