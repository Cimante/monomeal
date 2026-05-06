import { MongoClient, ObjectId } from 'mongodb';
import { config } from 'dotenv';
config();

// Start Express app
import express, { json } from 'express';
import cors from 'cors';

const app = express();
app.use(json());
app.use(
  cors({
    origin: 'http://localhost:5173'
  })
);

const url = process.env.DATABASE_CONNECTION;
const mongoClient = new MongoClient(url);

const collections = {};

(async () => {
  console.clear();

  try {
    await mongoClient.connect();
    app.locals.db = mongoClient.db('Monomeal');
    app.listen(1338, () => console.log('Сервер запущен'));

    collections.recipes = app.locals.db.collection('Recipes');
    collections.ingredients = app.locals.db.collection('Ingredients');
    collections.nutrients = app.locals.db.collection('Nutrients');
  } catch (err) {
    console.error('Ошибка', err);
  }
})();

// === Nutrients ===

app.get('/api/nutrients/', async (req, res) => {
  try {
    const nutrients = await collections.nutrients.find({}).toArray();
    res.send(nutrients).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.get('/api/nutrients/:id', async (req, res) => {
  try {
    const nutrient = await collections.nutrients.findOne({
      _id: new ObjectId(req.params.id)
    });
    res.send(nutrient);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.patch('/api/nutrients/:id', async (req, res) => {
  try {
    const nutrient = await collections.nutrients.findOneAndUpdate(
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

app.post('/api/nutrients/new', async (req, res) => {
  try {
    await collections.nutrients.insertOne(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.delete('/api/nutrients/delete/:id', async (req, res) => {
  try {
    await collections.nutrients.deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

// === Recipes ===

// Добавляет содержание нутриентов на 100 г/мл по каждому из ингредиентов
const recipeWithNutrientsInfo = async (recipe) => {
  const exactIngredientsIds = recipe.appliedIngredients
    .map((i) => i._id)
    .map((id) => new ObjectId(String(id)));

  const ingredients = await collections.ingredients
    .find({
      _id: { $in: exactIngredientsIds }
    })
    .toArray();

  recipe.appliedIngredients.forEach((ingr) => {
    let targetIngredient = ingredients.find((i) => i._id.equals(ingr._id));
    if (targetIngredient) {
      ingr.nutrients = targetIngredient.nutrients;
    }
  });

  return recipe;
};

// Добавляет содержание нутриентов по каждому из ингредиентов в пересчёте на кол-во ингредиента
const recipeWithNutrientsCalc = (recipe) => {};

app.get('/api/recipes/', async (req, res) => {
  try {
    const recipes = await collections.recipes.find({}).toArray();
    res.send(recipes).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.get('/api/recipes/:id', async (req, res) => {
  try {
    const recipe = await collections.recipes.findOne({
      _id: new ObjectId(req.params.id)
    });

    const enrichedRecipe = await recipeWithNutrientsInfo(recipe);

    res.send(enrichedRecipe);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.patch('/api/recipes/:id', async (req, res) => {
  try {
    const recipe = await collections.recipes.findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body },
      { returnDocument: 'after' }
    );
    res.send(recipe);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.patch('/api/recipes/update-many', async (req, res) => {
  // Обновляет несколько рецептов
  // try {
  //     await collections.recipes.updateMany({ _id: { $in: req.body.ids } }, { $set: req.body.data });
  //     res.sendStatus(200);
  //   }
  //   catch(err) {
  //     console.log(err);
  //     res.sendStatus(500);
  //   }
  // }
});

app.post('/api/recipes/new', async (req, res) => {
  try {
    await collections.recipes.insertOne(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.delete('/api/recipes/:id', async (req, res) => {
  try {
    await collections.recipes.deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

// === Ingredients ===

app.get('/api/ingredients/', async (req, res) => {
  try {
    let ingredients = [];
    if (req.query.name && req.query.name.length > 0) {
      ingredients = await collections.ingredients
        .find({
          name: new RegExp('.*' + req.query.name + '.*')
        })
        .toArray();
    } else {
      ingredients = await collections.ingredients.find({}).toArray();
    }
    res.status(200).send(ingredients);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.get('/api/ingredients/:id', async (req, res) => {
  try {
    const ingredient = await collections.ingredients.findOne({
      _id: new ObjectId(req.params.id)
    });
    res.status(200).send(ingredient);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.get('/api/ingredients/many', async (req, res) => {
  try {
    const ids = req.query.ids.split(',').map((id) => new ObjectId(String(id).trim()));
    const ingredients = await collections.ingredients.find({ _id: { $in: ids } }).toArray();
    res.status(200).send(ingredients);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.patch('/api/ingredients/:id', async (req, res) => {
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
    const ingredient = await collections.ingredients.findOneAndUpdate(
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

app.post('/api/ingredients/new', async (req, res) => {
  let resultId;
  try {
    const result = await collections.ingredients.insertOne(req.body);
    resultId = result.insertedId;
    res.send(resultId).status(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

// Создаёт новый ингредиент только с именем. Нужен при создании рецепта.
app.put('/api/ingredients/new-empty', async (req, res) => {
  try {
    const nutrients = await collections.nutrients.find({}).toArray();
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
    const result = await collections.ingredients
      .insertOne(ingredient)
      .then(async (r) => {
        const target = await collections.ingredients.findOne({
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

app.delete('/api/ingredients/:id', async (req, res) => {
  try {
    await collections.ingredients.deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.sendStatus(200);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

process.on('SIGINT', async () => {
  await mongoClient.close();
  process.exit();
});
