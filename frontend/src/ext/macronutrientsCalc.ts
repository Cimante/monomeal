const activity = {
  0: 1.2, // сидячий образ жизни, отсутствие тренировок
  1: 1.375, // легкая активность (небольшие упражнения или прогулки 1–3 раза в неделю)
  2: 1.55, // умеренная активность (тренировки 3–4 раза в неделю)
  3: 1.7, // высокая активность (интенсивные тренировки 5–7 раз в неделю или тяжелая физическая работа)
  4: 1.9 // экстремальная нагрузка (очень тяжелый труд или тренировки по несколько раз в день)
};

export interface ICaloriesTargetProps {
  gender: 'male' | 'female';
  age: number;
  weight: number;
  height: number;
  activityType: 0 | 1 | 2 | 3 | 4;
  target: 'lose' | 'maintain' | 'gain';
}

export function caloriesTargetCalc(props: ICaloriesTargetProps): number {
  let BMR = 10 * props.weight + 6.25 * props.height - 5 * props.age; // Расчет базового обмена

  if (props.gender === 'male') BMR += 5;
  else BMR -= 161;

  BMR *= activity[props.activityType];

  if (props.target === 'lose') BMR *= 0.85;
  else if (props.target === 'gain') BMR *= 1.15;

  return Math.round(BMR);
}

export function proteinsTargetCalc(
  props: ICaloriesTargetProps
): Record<'min' | 'max' | 'avr', number> {
  if (props.age >= 60) {
    return {
      min: 1.2 * props.weight,
      max: 1.5 * props.weight,
      avr: 1.35 * props.weight
    };
  }
  if (props.target === 'gain') {
    return {
      min: 1.6 * props.weight,
      max: 2.2 * props.weight,
      avr: 1.9 * props.weight
    };
  }
  if (props.target === 'lose') {
    return {
      min: 1.2 * props.weight,
      max: 1.8 * props.weight,
      avr: 1.5 * props.weight
    };
  }
  if (props.target === 'maintain' || props.activityType <= 3) {
    return {
      min: 1.2 * props.weight,
      max: 1.6 * props.weight,
      avr: 1.4 * props.weight
    };
  }
  if (props.activityType === 0) {
    return {
      min: 0.8 * props.weight,
      max: 1 * props.weight,
      avr: 0.9 * props.weight
    };
  }

  return {
    min: NaN,
    max: NaN,
    avr: NaN
  };
}

export function calc(props: ICaloriesTargetProps) {
  let calories = caloriesTargetCalc(props);
  const proteins = proteinsTargetCalc(props);
  const lipids = Math.floor((calories * 0.3) / 9);
  const carbs = Math.floor((calories - (lipids * 9 + proteins.avr * 4)) / 4);

  const proteinsAvr = Math.floor(proteins.avr);
  calories = proteinsAvr * 4 + lipids * 9 + carbs * 4;

  return { calories, proteins: proteinsAvr, lipids, carbs };
}
