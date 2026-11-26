// Добавляет содержание нутриентов по каждому из ингредиентов в пересчёте на кол-во ингредиента
export const recipeNutrientsRange = (recipe) => {
  // const nutrients = recipe.appliedIngredients.reduce((acc, curr) => {
  //   Object.entries(curr.nutrients).forEach(([name, nutrient]) => {
  //     const min = (nutrient.amount.min / 100) * curr.amount;
  //     const max = (nutrient.amount.max / 100) * curr.amount;
  //     if (name in acc) {
  //       acc[name] = { min: acc[name].min + min, max: acc[name].max + max };
  //     } else {
  //       acc[name] = { min, max };
  //     }
  //   });
  //   return acc;
  // }, {});

  const nutrientsNormalize = recipe.recipeNutrientsPerServing.map((nutrient) => {
    const min = Number(Math.round(nutrient.nutrientTotalAmount.min * 100) / 100);
    const max = Math.max(min, Number(Math.round(nutrient.nutrientTotalAmount.max * 100) / 100));
    const mean = (min + max) / 2;
    const variance = Math.pow(max - min, 2) / 12;
    return [nutrient.name, { min, max, mean, variance }];
  });

  const recipeStats = recipe.appliedIngredients.reduce((acc, curr) => {
    const amount = curr.amount / 100 / recipe.servings;

    Object.entries(curr.nutrients).forEach(([name, nutrient]) => {
      const min = Number(nutrient.amount.min);
      const max = Number(nutrient.amount.max);
      const mean = (min + max) / 2;
      const variance = Math.pow(max - min, 2) / 12;

      if (!(name in acc)) acc[name] = { mean: 0, variance: 0 };
      acc[name].mean += mean * amount;
      acc[name].variance += Math.pow(amount, 2) * variance;
    });

    return acc;
  }, {});

  const recipeStatsSd = Object.entries(recipeStats).map(([name, value]) => [
    name,
    {
      mean: Math.round(value.mean * 100) / 100,
      variance: Math.round(value.variance * 100) / 100,
      sd: Math.sqrt(value.variance)
    }
  ]);

  return {
    ...recipe,
    recipeNutrients: Object.fromEntries(nutrientsNormalize), // наивные границы (min/max)
    recipeStats: Object.fromEntries(recipeStatsSd) // mean/variance через CLT
  };
};
