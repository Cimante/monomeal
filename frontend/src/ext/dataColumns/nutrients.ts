import type { ColumnDef } from '@tanstack/vue-table';
import type { features } from '@/components/app/DataTable/features';
import type { Nutrient } from '@/types/Nutrient.ts';

// header — обычная строка: кнопку сортировки добавляет сам DataTable.
// Колонку с кнопками описывать не нужно — её добавляет DataTable через слот #actions.
export const columns: ColumnDef<typeof features, Nutrient>[] = [
  { accessorKey: 'name', header: 'Имя' },
  { accessorKey: 'units', header: 'Единицы измерения' },
  { accessorKey: 'alias', header: 'Прочие названия' },
  {
    accessorKey: 'fullOrder',
    header: 'Порядок',
    cell: ({ row }) => (!row.original.fullOrder ? 0 : row.original.fullOrder)
  }
];
