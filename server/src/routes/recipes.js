import express from 'express';
import { ObjectId } from 'mongodb';
import { recipeNutrientsRange } from '../utils/recipeNutrients.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const searchObject = {};
  if (req.query.name) {
    searchObject.name = new RegExp('.*' + req.query.name + '.*');
  }
  try {
    const recipes = await req.db.collection('Recipes').find(searchObject).toArray();
    res.send(recipes).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const recipe = await req.db.collection('Recipes').findOne({
      _id: new ObjectId(req.params.id)
    });

    // const enrichedRecipe = await recipeWithNutrientsInfo(recipe, req.db.collection('Ingredients'));

    res.send(recipe);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const recipe = await req.db
      .collection('Recipes')
      .findOneAndUpdate(
        { _id: new ObjectId(req.params.id) },
        { $set: recipeNutrientsRange(req.body) },
        { returnDocument: 'after' }
      );

    res.send(recipe);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.post('/new', async (req, res) => {
  try {
    await req.db.collection('Recipes').insertOne(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await req.db.collection('Recipes').deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

export default router;
