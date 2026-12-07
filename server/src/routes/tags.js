import express from 'express';
import { ObjectId } from 'mongodb';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const searchObject = {};
    if (req.query.name) {
      searchObject.name = new RegExp('.*' + req.query.name + '.*');
    }
    if (req.query.allowedFor && req.query.allowedFor !== 'all') {
      searchObject.allowedFor = req.query.allowedFor;
    }
    const tags = await req.db.collection('Tags').find(searchObject).toArray();
    res.send(tags).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const tag = await req.db.collection('Tags').findOne({
      _id: new ObjectId(req.params.id)
    });
    res.send(tag).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.put('/create', async (req, res) => {
  try {
    const newTag = {
      _id: new ObjectId()
    };

    Object.assign(newTag, req.body);
    await req.db.collection('Tags').insertOne(newTag);
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

router.patch('/update/:id', async (req, res) => {
  try {
    await req.db.collection('Tags').updateOne(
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
    await req.db.collection('Tags').deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

export default router;
