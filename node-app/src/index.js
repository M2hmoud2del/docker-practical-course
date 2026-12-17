const express = require('express');
const mongoose = require('mongoose');
const { createClient } = require('redis');
const app = express();
const PORT = process.env.PORT || 4000;
const { Client } = require('pg');

const MONGO_USER = process.env.MONGO_USER || 'root';
const MONGO_PASSWORD = process.env.MONGO_PASSWORD || 'example';
const MONGO_DB = process.env.MONGO_DB || 'myapp';
const MONGO_PORT = process.env.MONGO_PORT || 27017;

const URI = `mongodb://${encodeURIComponent(MONGO_USER)}:${encodeURIComponent(MONGO_PASSWORD)}@mongo:${MONGO_PORT}/${MONGO_DB}?authSource=admin`;

mongoose.connect(URI)
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((err) => {
  console.error('Error connecting to MongoDB', err);
});

const redis = createClient({
  url: process.env.REDIS_URL || 'redis://redis:6379',
});

redis.on('connect', () => {
  console.log('Connected to Redis');
});

redis.on('error', (err) => {
  console.error('Error connecting to Redis', err);
});

redis.connect()

const client = new Client({
  user: process.env.POSTGRES_USER || 'postgres',
  host: process.env.POSTGRES_HOST || 'postgres',
  database: process.env.POSTGRES_DB || 'myapp',
  password: process.env.POSTGRES_PASSWORD || 'example',
  port: process.env.POSTGRES_PORT || 5432,
});

client.connect()
.then(() => {
  console.log('Connected to PostgreSQL');
})
.catch((err) => {
  console.error('Error connecting to PostgreSQL', err);
});



app.get('/', (req, res) => {
  redis.set('product', 'product data');
  res.send('Hello World!adad');
});

app.get('/product', async (req, res) => {
  const product = await redis.get('product');
  res.send(product);
});

app.listen(PORT, () => {
  console.log(`Example app listening at http://localhost:${PORT}`);
});