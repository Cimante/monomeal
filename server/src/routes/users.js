import express from 'express';
import { ObjectId } from 'mongodb';

const router = express.Router();

router.get('', async (req, res) => {
  try {
    const users = await req.db.collection('Users').find({}).toArray();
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
      _id: new ObjectId(req.body._id || null)
    };
    await req.db.collection('Users').insertOne(Object.assign(req.body, newUser));
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.patch('/:id', async (req, res) => {
  try {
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
