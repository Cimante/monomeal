import type { ColumnDef } from '@tanstack/vue-table';
import type { features } from '@/components/app/DataTable/features';
import type { Nutrient } from '@/types/Nutrient.ts';
import { h } from 'vue';

// header — обычная строка: кнопку сортировки добавляет сам DataTable.
// Колонку с кнопками описывать не нужно — её добавляет DataTable через слот #actions.
export const columns: ColumnDef<typeof features, Nutrient>[] = [
  {
    accessorKey: 'name',
    header: 'Имя',
    cell: ({ row }) => h('p', { class: 'text-balance w-40' }, () => row.original.name)
  },
  { accessorKey: 'units', header: 'Единицы измерения' },
  {
    accessorKey: 'alias',
    header: 'Прочие названия',
    cell: ({ row }) => h('p', { class: 'text-balance w-60' }, () => row.original.alias)
  },
  {
    accessorKey: 'fullOrder',
    header: 'Порядок',
    cell: ({ row }) => {
      const value =
        row.original?.fullOrder !== undefined
          ? row.original.fullOrder
          : h('i', { class: 'mdi mdi-close text-sm' }, '');
      return h('p', { class: 'tabular-nums w-10' }, value);
    }
  },
  {
    accessorKey: 'weight',
    header: 'Вес в подборе',
    cell: ({ row }) => {
      const value =
        row.original?.weight !== undefined
          ? row.original.weight
          : h('i', { class: 'mdi mdi-close text-sm' }, '');
      return h('p', { class: 'tabular-nums w-10' }, value);
    }
  }
];
