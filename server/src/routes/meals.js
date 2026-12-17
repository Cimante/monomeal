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

    res.send(rankRecipes(recipes, user.dailyRates)).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

/**
 * req.query.userID – ID пользователя.
 */
router.get('/today', async (req, res) => {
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

    const rations = {};
    for await (const mealtime of user.mealtimes) {
      rations[mealtime.name] = null;
      const recipes = await req.db
        .collection('Recipes')
        .find({
          type: mealtime.group
        })
        .toArray();
      const percent = mealtime.caloriePercent / 100;
      const dailyRatesByMealtime = Object.entries(user.dailyRates).reduce((acc, [name, dr]) => {
        acc[name] = Object.fromEntries(
          Object.entries(dr).map(([key, value]) => [key, value * percent])
        );
        return acc;
      }, {});

      const nutrientWeights = await req.db
        .collection('Nutrients')
        .find({})
        .toArray()
        .then((data) => {
          return Object.fromEntries(data.map((nutrient) => [nutrient.name, nutrient?.weight]));
        });

      const ranks = rankRecipes(recipes, dailyRatesByMealtime, nutrientWeights);

      if (ranks.length > 0) rations[mealtime.name] = ranks[0];
    }

    res.send(rations).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

export default router;
