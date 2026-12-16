import { MongoClient } from 'mongodb';
import { config } from 'dotenv';
config();

import express, { json } from 'express';
import cors from 'cors';

import nutrientsRouter from './src/routes/nutrients.js';
import ingredientsRouter from './src/routes/ingredients.js';
import recipesRouter from './src/routes/recipes.js';
import usersRouter from './src/routes/users.js';
import mealsRouter from './src/routes/meals.js';
import tagsRouter from './src/routes/tags.js';

const app = express();
const mongoClient = new MongoClient(process.env.DATABASE_CONNECTION);

async function startServer() {
  console.clear();
  await mongoClient.connect();
  const db = mongoClient.db('Monomeal');

  app.use(json());
  app.use(
    cors({
      origin: 'http://localhost:5173'
    })
  );

  app.use((req, res, next) => {
    req.db = db;
    res.setHeader('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    next();
  });

  app.use('/api/nutrients', nutrientsRouter);
  app.use('/api/ingredients', ingredientsRouter);
  app.use('/api/recipes', recipesRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/meals', mealsRouter);
  app.use('/api/tags', tagsRouter);

  app.listen(1338, () => {
    console.log('Сервер запущен');
  });
}

startServer().catch(console.error);

process.on('SIGINT', async () => {
  await mongoClient.close();
  process.exit();
});
