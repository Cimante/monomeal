import type { ColumnDef } from '@tanstack/vue-table';
import type { features } from '@/components/app/DataTable/features';
import type { User } from '@/types/User.ts';

// header — обычная строка: кнопку сортировки добавляет сам DataTable.
// Колонку с кнопками описывать не нужно — её добавляет DataTable через слот #actions.
export const columns: ColumnDef<typeof features, User>[] = [
  { accessorKey: 'name', header: 'Имя' },
  { accessorKey: 'weight', header: 'Вес, кг' },
  { accessorKey: 'target', header: 'Цель' },
  { accessorKey: 'userSettings.preset', header: 'Пресет' },
  { accessorKey: 'userSettings.calories', header: 'Лимит калорий' }
];
