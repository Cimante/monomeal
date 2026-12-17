import type { ColumnDef } from '@tanstack/vue-table';
import type { features } from '@/components/app/DataTable/features';
import type { Tag } from '@/types/Tags.ts';
import { h } from 'vue';
import { translateEntityType } from '@/ext/dicts';

// header — обычная строка: кнопку сортировки добавляет сам DataTable.
// Колонку с кнопками описывать не нужно — её добавляет DataTable через слот #actions.
export const columns: ColumnDef<typeof features, Tag>[] = [
  {
    accessorKey: 'name',
    header: 'Имя',
    cell: ({ row }) => {
      return h('p', { class: 'w-50 text-balance' }, () => row.original.name);
    }
  },
  {
    accessorKey: 'description',
    header: 'Описание',
    cell: ({ row }) => {
      return h('p', { class: 'text-balance' }, () => row.original.description);
    }
  },
  {
    accessorKey: 'allowedFor',
    header: 'Доступно для',
    cell: ({ row }) => {
      return h('p', { class: 'w-10' }, () => translateEntityType(row.original.allowedFor));
    }
  }
];
