import express from 'express';
import { ObjectId } from 'mongodb';
import { rankRecipes } from '../utils/recipeRanking.js';

const router = express.Router();

/**
 * req.query.userID – это ID пользователя.
 * req.query.filters – это фильтры, по которым мы фильтруем всю коллекцию рецептов
 */
router.get('/', async (req, res) => {
  try {
    const user = await req.db
      .collection('Users')
      .findOne({
        _id: new ObjectId(req.query.userId)
      })
      .then((data) => {
        data.dailyRates = Object.entries(data.dailyRates).reduce((acc, [name, dt]) => {
          acc[name] = {
            ...dt,
            mean: (dt.min + dt.max) / 2
          };
          return acc;
        }, {});
        return data;
      });

    const recipes = await req.db.collection('Recipes').find({}).toArray();

    // Prevent caching for test
    res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    res.send(rankRecipes(recipes, user.dailyRates)).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

export default router;
