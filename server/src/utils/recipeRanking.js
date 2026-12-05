/*
candidates — это результат предварительного отсева по MongoDB до того, как в дело идёт что-либо из нутриентной математики (nutrientDistance, rankRecipes и т.д.). То есть это уже суженный список рецептов, каждый из которых:

- подходит по типу приёма пищи (mealTypes содержит нужный, например "lunch");
- не содержит ингредиентов, на которые у пользователя аллергия;
- не содержит нелюбимых/исключённых ингредиентов;
- соответствует диетическим ограничениям (вегетарианство, халяль и т.п., если применимо);
- возможно, прошёл черновой отсев по грубому диапазону калорийности, если вы решили его использовать как индекс.
*/

/**
 * @description Расчёт дистанции между нутриентами рецепта и потребностями пользователя. Меньше = лучше.
 * @param {Object} recipe Рецепт целиком
 * @param {Array} target Дневные нормы пользователя, взятые из профиля
 * @param {Object} weights Веса для каждого нутриента, чтобы при сравнении рецептов по нутриентам были различия в важности. (0-1)
 * @returns
 */
// recipe: CreateRecipe, targets: { [nutrientKey]: number }, weights: { [nutrientKey]: number }
function nutrientDistance(recipe, targets, weights = {}) {
  let weightedSumSquares = 0;
  let totalWeight = 0;

  for (const [key, target] of Object.entries(targets)) {
    const targetMean = target?.mean;
    if (!targetMean) continue;

    const stats = rangeStats(recipe.nutrients[key]?.amount);
    const recipeMean = stats ? stats.mean : 0;

    // штрафуем только за выход за пределы диапазона цели
    const lo = target.min ?? targetMean;
    const hi = target.max ?? targetMean;
    const gap = recipeMean < lo ? lo - recipeMean : recipeMean > hi ? recipeMean - hi : 0;
    const relDiff = gap / targetMean;

    const weight = weights[key] ?? 1;

    weightedSumSquares += weight * relDiff ** 2;
    totalWeight += weight;
  }

  return totalWeight > 0 ? Math.sqrt(weightedSumSquares / totalWeight) : Infinity;
}

// RangeAmount { min: number|null, max: number|null } -> { mean, variance, sd } | null
// sd - standart deviation (стандартное отклонение)
function rangeStats(range) {
  if (!range) return null;
  const { min, max } = range;
  if (min == null && max == null) return null; // данных нет
  const lo = min ?? max;
  const hi = max ?? min; // одна граница null → вырожденный диапазон
  const mean = (lo + hi) / 2;
  const variance = (hi - lo) ** 2 / 12;
  return { mean, variance, sd: Math.sqrt(variance) };
}

function nutrientDistanceWithUncertainty(recipe, targets, weights = {}, uncertaintyWeight = 0.1) {
  const base = nutrientDistance(recipe, targets, weights);

  let uncertaintySum = 0;
  let count = 0;

  for (const [key, target] of Object.entries(targets)) {
    const targetMean = target?.mean;
    if (!targetMean) continue;

    const stats = rangeStats(recipe.nutrients[key]?.amount);
    if (!stats) continue;

    uncertaintySum += stats.sd / targetMean;
    count++;
  }

  const avgUncertainty = count > 0 ? uncertaintySum / count : 0;
  return base + uncertaintyWeight * avgUncertainty;
}

/*
Выбор лучшего рецепта из кандидатов
*/
function pickBestRecipe(candidates, targetStats, weights = {}) {
  let best = null;
  let bestScore = Infinity;

  for (const candidate of candidates) {
    const score = nutrientDistance(candidate.recipeStats, targetStats, weights);
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }

  return { recipe: best, score: bestScore };
}

/**
 * @description Топ-N вместо единственного победителя (пригодится для комбинаций). Чем ниже score, тем более подходящий рецепт
 * @param {Array} candidates Массив рецептов, отфильтрованный по признакам
 * @param {Array} targetStats Дневные нормы пользователя, взятые из профиля
 * @param {Object} weights Веса для каждого нутриента, чтобы при сравнении рецептов по нутриентам были различия в важности. (0-1)
 * @returns {Array} Массив рецептов с оценкой
 */
export function rankRecipes(candidates, targetStats, weights = {}) {
  return candidates
    .map((candidate) => ({
      recipe: {
        id: candidate._id,
        name: candidate.name
      },
      score: nutrientDistance(candidate, targetStats, weights)
    }))
    .sort((a, b) => a.score - b.score);
}

const round2 = (x) => Math.round(x * 100) / 100;

// RangeAmount -> [lo, hi] | null (одна граница null → вырожденный диапазон)
function toBounds(range) {
  if (!range) return null;
  const lo = range.min ?? range.max;
  const hi = range.max ?? range.min;
  return lo == null ? null : [lo, hi];
}

// ingredientsById: Map<string, Ingredient>, где ingredient.nutrients — NutrientProfile на 100 г
export function buildRecipeNutrients(recipe, ingredientsById, nutrientsDict) {
  const totals = {}; // key -> { _id, type, units, min, max } на весь рецепт

  for (const item of recipe.ingredients) {
    const ingredient = ingredientsById.get(String(item._id));
    const grams = toBounds(item.amount);
    if (!ingredient || !grams) continue; // нет ингредиента или количества — пропускаем
    const [gMin, gMax] = grams;

    for (const [key, nutrient] of Object.entries(ingredient.nutrients)) {
      const per100 = toBounds(nutrient.amount);
      if (!per100) continue;
      const [nMin, nMax] = per100;

      if (!totals[key]) {
        const n = nutrientsDict.get(String(nutrient._id));
        totals[key] = {
          _id: nutrient._id,
          type: n.type,
          units: n.units,
          min: 0,
          max: 0
        };
      }
      // все величины неотрицательны: нижняя граница = min × min, верхняя = max × max
      totals[key].min += (nMin / 100) * gMin;
      totals[key].max += (nMax / 100) * gMax;
    }
  }

  const servings = recipe.servings > 0 ? recipe.servings : 1;

  return Object.fromEntries(
    Object.entries(totals).map(([key, t]) => [
      key,
      {
        _id: t._id,
        type: t.type,
        units: t.units,
        amount: { min: round2(t.min / servings), max: round2(t.max / servings) }
      }
    ])
  );
}
