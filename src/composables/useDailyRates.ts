import type IUser from '@/types/User';
import type { INutrient } from '@/types/Nutrient';
import type { INutrientAmount } from '@/types/Nutrient';
import { readonly, ref, computed } from 'vue';

type TDailyRatesValue = INutrientAmount['amount'];

export default function useDailyRates(user: IUser, nutrient: INutrient) {
  const dailyRates = ref(new Map<string, TDailyRatesValue>());
  const DEFAULT = { min: 0, max: 0 };

  const n = nutrient;
  const u = user;

  if (
    u.userSettings.preset === 'breastfeeding' &&
    (n.daily_rate.breastfeeding.min || n.daily_rate.breastfeeding.max)
  ) {
    dailyRates.value.set('breastfeeding', n.daily_rate.breastfeeding);
  }

  if (
    u.userSettings.preset === 'pregnancy' &&
    (n.daily_rate.pregnancy.min || n.daily_rate.pregnancy.max)
  ) {
    dailyRates.value.set('pregnancy', n.daily_rate.pregnancy);
  }

  if (u.userSettings.preset === 'sport' && (n.daily_rate.sport.min || n.daily_rate.sport.max)) {
    dailyRates.value.set('sport', n.daily_rate.sport);
  }

  if (u.gender === 'male' && (n.daily_rate.male.min || n.daily_rate.male.max)) {
    dailyRates.value.set('male', n.daily_rate.male);
  } else if (u.gender === 'female' && (n.daily_rate.female.min || n.daily_rate.female.max)) {
    dailyRates.value.set('female', n.daily_rate.female);
  }

  if (n.daily_rate.common.min || n.daily_rate.common.max)
    dailyRates.value.set('common', n.daily_rate.common);

  if (dailyRates.value.size === 0)
    dailyRates.value.set('fixed', {
      min: n.daily_rate.fixed,
      max: n.daily_rate.fixed
    });

  const getRelevant = computed(() => {
    return (dailyRates: Map<string, TDailyRatesValue>, user: IUser): TDailyRatesValue => {
      if (user.userSettings.preset === 'pregnancy' && dailyRates.has('pregnancy')) {
        return dailyRates.get('pregnancy') || DEFAULT;
      } else if (user.userSettings.preset === 'breastfeeding' && dailyRates.has('breastfeeding')) {
        return dailyRates.get('breastfeeding') || DEFAULT;
      } else if (user.userSettings.preset === 'sport' && dailyRates.has('sport')) {
        return dailyRates.get('sport') || DEFAULT;
      } else if (user.gender === 'male' && dailyRates.has('male')) {
        return dailyRates.get('male') || DEFAULT;
      } else if (user.gender === 'female' && dailyRates.has('female')) {
        return dailyRates.get('female') || DEFAULT;
      } else if (dailyRates.has('common')) {
        return dailyRates.get('common') || DEFAULT;
      } else if (dailyRates.has('fixed')) {
        return dailyRates.get('fixed') || DEFAULT;
      }
      return DEFAULT;
    };
  });

  return {
    dailyRates: readonly(dailyRates.value),
    relevant: getRelevant.value(dailyRates.value, u)
  };
}
