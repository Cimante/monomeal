import { h } from 'vue';
import type { ColumnDef } from '@tanstack/vue-table';
import type { features } from '@/components/app/DataTable/features';
import type { Ingredient } from '@/types/Ingredient.ts';
import { Badge } from '@/components/ui';

// header — обычная строка: кнопку сортировки добавляет сам DataTable.
// Колонку с кнопками описывать не нужно — её добавляет DataTable через слот #actions.
export const columns: ColumnDef<typeof features, Ingredient>[] = [
  { accessorKey: 'name', header: 'Имя' },
  {
    accessorKey: 'labels',
    header: 'Метки',
    cell: ({ row }) => {
      if (Array.isArray(row.original.labels) && row.original.labels.length > 0) {
        const badges = row.original.labels.map((label) =>
          h(Badge, { variant: 'secondary' }, () => label.name)
        );
        return h('div', {}, () => badges);
      } else {
        return '—';
      }
    }
  },
  {
    accessorKey: 'filled',
    header: 'Заполнен',
    cell: ({ row }) => {
      return h(Badge, { variant: row.original.filled ? 'default' : 'outline' }, () =>
        row.original.filled ? 'Да' : 'Нет'
      );
    }
  }
];
