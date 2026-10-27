/**
 * @description
 * @param {IUser} user Конфигурация пользователя (параметры, цель, пресет, и т.д.)
 * @param {INutrient[]} nutrients Список всех нутриентов в системе с их дневными нормами
 */
export default async function calcUserDailyRates(user, nutrients) {
  const dailyRates = new Object();

  nutrients.forEach((nutrient) => {
    let result = {
      min: nutrient.daily_rate.fixed || null,
      max: nutrient.daily_rate.fixed || null
    };

    switch (true) {
      case Boolean(
        user.gender === 'female' &&
        user.userSettings.preset === 'breastfeeding' &&
        (nutrient.daily_rate.breastfeeding.min || nutrient.daily_rate.breastfeeding.max)
      ):
        result = nutrient.daily_rate.breastfeeding;
        break;
      case Boolean(
        user.gender === 'female' &&
        user.userSettings.preset === 'pregnant' &&
        (nutrient.daily_rate.pregnant.min || nutrient.daily_rate.pregnant.max)
      ):
        result = nutrient.daily_rate.pregnant;
        break;
      case Boolean(
        user.gender === 'female' &&
        (nutrient.daily_rate.female.min || nutrient.daily_rate.female.max)
      ):
        result = nutrient.daily_rate.female;
        break;
      case Boolean(
        user.gender === 'male' && (nutrient.daily_rate.male.min || nutrient.daily_rate.male.max)
      ):
        result = nutrient.daily_rate.male;
        break;
      case Boolean(
        user.userSettings.preset === 'sport' &&
        (nutrient.daily_rate.weightFactorSport.min || nutrient.daily_rate.weightFactorSport.max)
      ):
        let weightFactorSport = {
          min: Number(nutrient.daily_rate.weightFactorSport.min) * user.weight,
          max: Number(nutrient.daily_rate.weightFactorSport.max) * user.weight
        };
        result = weightFactorSport;
        break;
      case Boolean(
        user.userSettings.preset === 'sport' &&
        (nutrient.daily_rate.sport.min || nutrient.daily_rate.sport.max)
      ):
        result = nutrient.daily_rate.sport;
        break;
      case Boolean(nutrient.daily_rate.weightFactor.min || nutrient.daily_rate.weightFactor.max):
        let weightFactor = {
          min: Number(nutrient.daily_rate.weightFactor.min) * user.weight,
          max: Number(nutrient.daily_rate.weightFactor.max) * user.weight
        };
        result = weightFactor;
        break;
      case Boolean(nutrient.daily_rate.common.min || nutrient.daily_rate.common.max):
        result = nutrient.daily_rate.common;
        break;
    }

    dailyRates[nutrient.name] = {
      _id: nutrient._id,
      type: nutrient.type,
      units: nutrient.units,
      min: result.min,
      max: result.max
    };
  });

  return dailyRates;
}
