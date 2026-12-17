import type { ColumnDef } from '@tanstack/vue-table';
import type { features } from '@/components/app/DataTable/features';
import type { Recipe } from '@/types/Recipe.ts';
import { h } from 'vue';
import { Badge } from '@/components/ui';

// header — обычная строка: кнопку сортировки добавляет сам DataTable.
// Колонку с кнопками описывать не нужно — её добавляет DataTable через слот #actions.
export const columns: ColumnDef<typeof features, Recipe>[] = [
  {
    accessorKey: 'name',
    header: 'Имя',
    cell: ({ row }) => {
      return h('p', { class: 'w-80 text-balance' }, () => row.original.name);
    }
  },
  {
    accessorKey: 'type',
    header: 'Тип',
    cell: ({ row }) => h(Badge, {}, () => row.original.type)
  },
  { accessorKey: 'time', header: 'Время, мин' },
  { accessorKey: 'difficulty', header: 'Сложность' },
  {
    accessorKey: 'labels',
    header: 'Метки',
    cell: ({ row }) => {
      if (Array.isArray(row.original.labels) && row.original.labels.length > 0) {
        const badges = row.original.labels.map((label) =>
          h(Badge, { variant: 'secondary' }, () => label.name)
        );
        return h('div', { class: 'flex flex-wrap gap-0.5 w-70' }, () => badges);
      } else {
        return '—';
      }
    }
  }
];
