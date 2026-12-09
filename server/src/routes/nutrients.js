import express from 'express';
import { ObjectId } from 'mongodb';
import escapeRegExp from '../utils/escapeRegExp.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const searchObject = {};
  if (req.query.name) {
    searchObject.name = new RegExp('.*' + escapeRegExp(req.query.name) + '.*');
  }
  try {
    const nutrients = await req.db.collection('Nutrients').find(searchObject).toArray();
    // Prevent caching for test
    res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    res.send(nutrients).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const nutrient = await req.db.collection('Nutrients').findOne({
      _id: new ObjectId(req.params.id)
    });
    // Prevent caching for test
    res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    res.send(nutrient);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const nutrient = await req.db
      .collection('Nutrients')
      .findOneAndUpdate(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body },
        { returnDocument: 'after' }
      );
    res.send(nutrient);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.post('/new', async (req, res) => {
  try {
    await req.db.collection('Nutrients').insertOne(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

// Удаляет нутриент и обновляет ингредиенты
router.delete('/delete/:id', async (req, res) => {
  try {
    const targetID = new ObjectId(req.params.id);

    const nutrientName = await req.db
      .collection('Nutrients')
      .findOne({
        _id: targetID
      })
      .then((r) => r.name)
      .catch((err) => {
        console.log(err);
        res.sendStatus(500);
      });

    await req.db
      .collection('Nutrients')
      .deleteOne({
        _id: targetID
      })
      .then(() => {
        let target = `nutrients.${nutrientName}`;
        req.db.collection('Ingredients').updateMany(
          {},
          {
            $unset: {
              [target]: ''
            }
          }
        );
      })
      .then(() => res.sendStatus(200))
      .catch((err) => {
        console.log(err);
        res.sendStatus(500);
      });
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

export default router;
