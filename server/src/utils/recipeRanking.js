/**
 * @description Расчёт дистанции между нутриентами рецепта и потребностями пользователя. Меньше = лучше.
 * @param {Object} recipeStats Поле recipeStats из рецепта
 * @param {Array} targetStats Дневные нормы пользователя, взятые из профиля
 * @param {Object} weights Веса для каждого нутриента, чтобы при сравнении рецептов по нутриентам были различия в важности. (0-1)
 * @returns
 */
function nutrientDistance(recipeStats, targetStats, weights = {}) {
  const keys = Object.keys(targetStats);
  let weightedSumSquares = 0;
  let totalWeight = 0;

  for (const key of keys) {
    const target = targetStats[key];
    if (!target?.mean) continue; // нет цели по этому нутриенту — пропускаем

    const recipe = recipeStats[key];
    const recipeMean = recipe ? recipe.mean : 0; // рецепт не содержит нутриент — считаем 0

    const relDiff = (recipeMean - target.mean) / target.mean;
    const weight = weights[key] ?? 1;

    weightedSumSquares += weight * relDiff * relDiff;
    totalWeight += weight;
  }

  return totalWeight > 0 ? Math.sqrt(weightedSumSquares / totalWeight) : Infinity;
}

/*
Учёт неопределённости (опционально, пока не используется)
Добавляет лёгкий штраф за непредсказуемость состава рецепта
*/
function nutrientDistanceWithUncertainty(
  recipeStats,
  targetStats,
  weights = {},
  uncertaintyWeight = 0.1
) {
  const baseDistance = nutrientDistance(recipeStats, targetStats, weights);

  let uncertaintySum = 0;
  let count = 0;

  for (const key of Object.keys(targetStats)) {
    const target = targetStats[key];
    const recipe = recipeStats[key];
    if (!target?.mean || !recipe) continue;

    uncertaintySum += recipe.sd / target.mean; // относительный разброс рецепта
    count++;
  }

  const avgUncertainty = count > 0 ? uncertaintySum / count : 0;
  return baseDistance + uncertaintyWeight * avgUncertainty;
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
      recipe: candidate,
      score: nutrientDistance(candidate.recipeStats, targetStats, weights)
    }))
    .sort((a, b) => a.score - b.score);
}

/*
candidates — это результат предварительного отсева по MongoDB до того, как в дело идёт что-либо из нутриентной математики (nutrientDistance, rankRecipes и т.д.). То есть это уже суженный список рецептов, каждый из которых:

- подходит по типу приёма пищи (mealTypes содержит нужный, например "lunch");
- не содержит ингредиентов, на которые у пользователя аллергия;
- не содержит нелюбимых/исключённых ингредиентов;
- соответствует диетическим ограничениям (вегетарианство, халяль и т.п., если применимо);
- возможно, прошёл черновой отсев по грубому диапазону калорийности, если вы решили его использовать как индекс.
*/
