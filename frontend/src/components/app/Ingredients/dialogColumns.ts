import { h } from 'vue';
import type { ColumnDef } from '@tanstack/vue-table';
import type { features } from '@/components/app/DataTable/features';
import type { NutrientListItem } from '@/types/Nutrient';
import RangeNumbers from '@/components/app/layout/RangeNumbers.vue';
import type { RangeAmount } from '@/types/_UtilityTypes';

// header — обычная строка: кнопку сортировки добавляет сам DataTable.
// Колонку с кнопками описывать не нужно — её добавляет DataTable через слот #actions.
export const columns: ColumnDef<typeof features, NutrientListItem>[] = [
  { accessorKey: 'name', header: 'Имя' },
  {
    accessorKey: 'amount',
    header: 'Количество',
    cell: ({ row }) =>
      h(RangeNumbers, {
        modelValue: row.original.amount,
        'onUpdate:modelValue': (v: RangeAmount) => (row.original.amount = v)
      })
  }
];
