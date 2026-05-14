import { ObjectId } from 'mongodb';

// Добавляет содержание нутриентов на 100 г/мл по каждому из ингредиентов
export default async function recipeWithNutrientsInfo(recipe, collection) {
  const exactIngredientsIds = recipe.appliedIngredients
    .map((i) => i._id)
    .map((id) => new ObjectId(String(id)));

  const ingredients = await collection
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
}
