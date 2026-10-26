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
  console.log(activity[props.activityType]);

  if (props.target === 'lose') BMR *= 0.85;
  else if (props.target === 'gain') BMR *= 1.15;

  return Math.round(BMR);
}
