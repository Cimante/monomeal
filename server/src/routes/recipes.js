import express from 'express';
import { ObjectId } from 'mongodb';
import recipeWithNutrientsInfo from '../utils/recipeWithNutrientsInfo.js';
import { recipeNutrientsRange } from '../utils/recipeNutrients.js';

const router = express.Router();

router.get('', async (req, res) => {
  try {
    const recipes = await req.db.collection('Recipes').find({}).toArray();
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

    const enrichedRecipe = await recipeWithNutrientsInfo(recipe, req.db.collection('Ingredients'));

    res.send(enrichedRecipe);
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

router.patch('/update-many', async (req, res) => {
  // Обновляет несколько рецептов
  // try {
  //     await req.db.collection('Recipes').updateMany({ _id: { $in: req.body.ids } }, { $set: req.body.data });
  //     res.sendStatus(200);
  //   }
  //   catch(err) {
  //     console.log(err);
  //     res.sendStatus(500);
  //   }
  // }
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
