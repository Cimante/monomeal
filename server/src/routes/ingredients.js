import express from 'express';
import { ObjectId } from 'mongodb';

const router = express.Router();

router.get('', async (req, res) => {
  try {
    let ingredients = [];
    if (req.query.name && req.query.name.length > 0) {
      ingredients = await req.db
        .collection('Ingredients')
        .find({
          name: new RegExp('.*' + req.query.name + '.*')
        })
        .toArray();
    } else {
      ingredients = await req.db.collection('Ingredients').find({}).toArray();
    }
    // Prevent caching for test
    res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    res.status(200).send(ingredients);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const ingredient = await req.db.collection('Ingredients').findOne({
      _id: new ObjectId(req.params.id)
    });
    // Prevent caching for test
    res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    res.status(200).send(ingredient);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.get('/many', async (req, res) => {
  try {
    const ids = req.query.ids.split(',').map((id) => new ObjectId(String(id).trim()));
    const ingredients = await req.db
      .collection('Ingredients')
      .find({ _id: { $in: ids } })
      .toArray();
    // Prevent caching for test
    res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    res.status(200).send(ingredients);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.patch('/:id', async (req, res) => {
  /**
   * TODO: Обновлять все рецепты, которые используют данный ингредиент
   * 1. Найти все рецепты которые используют данный ингредиент
   * 2. Пересчитать у них итоговое количество КБЖУ
   * 3. Записать их обратно
   */

  try {
    req.body.nutrients = Object.fromEntries(
      Object.entries(req.body.nutrients).map(([key, value]) => [
        key,
        { ...value, _id: new ObjectId(String(value._id)) }
      ])
    );
    if (req.body._id) delete req.body._id;
    const ingredient = await req.db
      .collection('Ingredients')
      .findOneAndUpdate(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body },
        { returnDocument: 'after' }
      );
    res.send(ingredient);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.post('/new', async (req, res) => {
  let resultId;
  try {
    const result = await req.db.collection('Ingredients').insertOne(req.body);
    resultId = result.insertedId;
    res.send(resultId).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

// Создаёт новый ингредиент только с именем. Нужен при создании рецепта.
router.put('/new-empty', async (req, res) => {
  try {
    const nutrients = await req.db.collection('Nutrients').find({}).toArray();
    const nutrientsMap = nutrients.reduce((acc, curr) => {
      acc[curr.name] = {
        amount: 0,
        _id: curr._id
      };
      return acc;
    }, {});

    const ingredient = {
      name: req.body.name,
      description: '',
      labels: [],
      nutrients: nutrientsMap,
      isNew: true
    };
    const result = await req.db
      .collection('Ingredients')
      .insertOne(ingredient)
      .then(async (r) => {
        const target = await req.db.collection('Ingredients').findOne({
          _id: new ObjectId(r.insertedId)
        });
        res.send(target).status(200);
      })
      .catch((err) => {
        console.log(err);
        res.sendStatus(500);
      });
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await req.db.collection('Ingredients').deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

export default router;
