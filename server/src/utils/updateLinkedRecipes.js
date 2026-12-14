import { ObjectId } from 'mongodb';
import { buildRecipeNutrients } from './recipeRanking.js';

/**
 * @description Обновление нутриентного профиля всех рецептов, которые используют обновлённый ингредиент
 * @param {string} ingredientId ID обновлённого ингредиента
 * @param {Db} DB База данных
 */
export default async function updateLinkedRecipes(ingredientId, DB) {
  const recipesFilter = {
    ingredients: {
      $elemMatch: {
        _id: ingredientId
      }
    }
  };
  const targetRecipes = await DB.collection('Recipes').find(recipesFilter);

  if (targetRecipes.hasNext()) {
    const nutrients = await DB.collection('Nutrients').find({}).toArray();
    const nutrientsDict = new Map(nutrients.map((d) => [String(d._id), d]));

    for await (const recipe of targetRecipes) {
      const ids = recipe.ingredients.map((i) => new ObjectId(i._id));
      const ingredients = await DB.collection('Ingredients')
        .find({
          _id: { $in: ids }
        })
        .toArray();
      const ingredientsById = new Map(ingredients.map((d) => [String(d._id), d]));
      const result = buildRecipeNutrients(recipe, ingredientsById, nutrientsDict);

      await DB.collection('Recipes').findOneAndUpdate(
        {
          _id: recipe._id
        },
        {
          $set: {
            nutrients: result
          }
        }
      );
    }
  }
}
