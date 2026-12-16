import express from 'express';
import { ObjectId } from 'mongodb';
import { buildRecipeNutrients } from '../utils/recipeRanking.js';
import escapeRegExp from '../utils/escapeRegExp.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const searchObject = {};
  if (req.query.name) {
    searchObject.name = new RegExp('.*' + escapeRegExp(req.query.name) + '.*');
  }
  try {
    const recipes = await req.db.collection('Recipes').find(searchObject).toArray();
    res.send(recipes).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.get('/many', async (req, res) => {
  try {
    const ids = req.query.ids
      .split(',')
      .map((id) => id.trim())
      .filter((id) => ObjectId.isValid(id))
      .map((id) => new ObjectId(id));
    const recipes = await req.db
      .collection('Recipes')
      .find({
        _id: {
          $in: ids
        }
      })
      .toArray();

    const nutrients = await req.db.collection('Nutrients').find({}).toArray();

    const orderedRecipes = [];
    for (const recipe of recipes) {
      let ordering = Object.entries(recipe.nutrients).map(([name, data]) => {
        const fullOrder = nutrients.find((n) => n.name === name)?.fullOrder;
        return [name, { ...data, fullOrder }];
      });
      recipe.nutrients = Object.fromEntries(ordering);
      orderedRecipes.push(recipe);
    }

    res.send(orderedRecipes).status(200);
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

    res.send(recipe);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const recipe = req.body;
    const ids = recipe.ingredients.map((i) => new ObjectId(i._id));

    const docs = await req.db
      .collection('Ingredients')
      .find({
        _id: { $in: ids }
      })
      .toArray();
    const ingredientsById = new Map(docs.map((d) => [String(d._id), d]));
    const nutrients = await req.db.collection('Nutrients').find({}).toArray();
    const nutrientsDict = new Map(nutrients.map((d) => [String(d._id), d]));

    recipe.nutrients = buildRecipeNutrients(recipe, ingredientsById, nutrientsDict);

    await req.db
      .collection('Recipes')
      .findOneAndUpdate(
        { _id: new ObjectId(req.params.id) },
        { $set: recipe },
        { returnDocument: 'after' }
      );

    res.send(recipe).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.post('/new', async (req, res) => {
  try {
    const recipe = req.body;
    const ids = recipe.ingredients.map((i) => new ObjectId(i._id));

    const docs = await req.db
      .collection('Ingredients')
      .find({
        _id: { $in: ids }
      })
      .toArray();
    const ingredientsById = new Map(docs.map((d) => [String(d._id), d]));
    const nutrients = await req.db.collection('Nutrients').find({}).toArray();
    const nutrientsDict = new Map(nutrients.map((d) => [String(d._id), d]));

    recipe.nutrients = buildRecipeNutrients(recipe, ingredientsById, nutrientsDict);

    await req.db.collection('Recipes').insertOne(recipe);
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
