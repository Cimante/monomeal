import express from 'express';
import { ObjectId } from 'mongodb';
import calcUserDailyRates from '../utils/calcUserDailyRates.js';
import escapeRegExp from '../utils/escapeRegExp.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const searchObject = {};
  if (req.query.name) {
    searchObject.name = new RegExp('.*' + escapeRegExp(req.query.name) + '.*');
  }
  try {
    const users = await req.db.collection('Users').find(searchObject).toArray();
    res.send(users).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await req.db.collection('Users').findOne({
      _id: new ObjectId(req.params.id)
    });
    res.send(user);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.put('/new', async (req, res) => {
  try {
    const newUser = {
      _id: new ObjectId()
    };
    const nutrients = await req.db.collection('Nutrients').find({}).toArray();
    const dailyRates = calcUserDailyRates(req.body, nutrients);

    Object.assign(newUser, req.body, dailyRates);

    await req.db.collection('Users').insertOne(newUser);
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const nutrients = await req.db.collection('Nutrients').find({}).toArray();
    const dailyRates = await calcUserDailyRates(req.body, nutrients);

    dailyRates['Калории'].min = dailyRates['Калории'].max = req.body.userSettings.calories;
    dailyRates['Белки'].min = dailyRates['Белки'].max = req.body.userSettings.proteins;
    dailyRates['Жиры'].min = dailyRates['Жиры'].max = req.body.userSettings.lipids;
    dailyRates['Углеводы'].min = dailyRates['Углеводы'].max = req.body.userSettings.carbs;

    Object.assign(req.body, { dailyRates });

    await req.db.collection('Users').updateOne(
      {
        _id: new ObjectId(req.params.id)
      },
      {
        $set: req.body
      }
    );
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await req.db.collection('Users').deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

export default router;
