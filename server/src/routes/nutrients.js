import express from 'express';
import { ObjectId } from 'mongodb';
import escapeRegExp from '../utils/escapeRegExp.js';
import { nutrientGroupsOrder } from '../utils/nutrientOrderDict.js';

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
    nutrients.sort((a, b) => (b.fullOrder || 0) - (a.fullOrder || 0));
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
    if (!nutrientGroupsOrder.has(req.body.type)) {
      res.sendStatus(422);
    }
    if (req.body.order === 0) {
      const nutrients = await req.db
        .collection('Nutrients')
        .find({
          type: req.body.type
        })
        .toArray();
      const highestOrder = nutrients
        .filter((n) => String(n._id) !== req.params.id)
        .map((n) => n.order)
        .sort((a, b) => b - a)[0];
      req.body.order = (highestOrder || 0) + 1;
    }
    req.body.fullOrder = nutrientGroupsOrder.get(req.body.type) + req.body.order;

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
    if (!nutrientGroupsOrder.has(req.body.type)) {
      res.sendStatus(422);
    }
    if (req.body.order === 0) {
      const nutrients = await req.db
        .collection('Nutrients')
        .find({
          type: req.body.type
        })
        .toArray();
      const highestOrder = nutrients.map((n) => n.order).sort((a, b) => b - a)[0];
      req.body.order = (highestOrder || 0) + 1;
    }
    req.body.fullOrder = nutrientGroupsOrder.get(req.body.type) + req.body.order;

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
