<script setup lang="ts" generic="TData extends RowData">
import { cn } from '@/lib/utils';
import type { ColumnDef, RowData, SortingState, Updater } from '@tanstack/vue-table';
import { computed, ref, useSlots } from 'vue';
import { FlexRender, useTable } from '@tanstack/vue-table';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { features } from './features';

const props = defineProps<{
  columns: ColumnDef<typeof features, TData>[];
  data: TData[];
  /** Начальная сортировка, например [{ id: 'name', desc: false }] */
  initialSorting?: SortingState;
  /** Стабильный id строки (по умолчанию — индекс) */
  getRowId?: (row: TData, index: number) => string;
  alignRight?: string[];
}>();

defineSlots<{
  /** Содержимое последней колонки. Колонка добавляется, только если слот передан. */
  actions?(props: { row: TData }): any;
  empty?(): any;
}>();

const slots = useSlots();
const sorting = ref<SortingState>(props.initialSorting ?? []);

function resolveUpdater<T>(updater: Updater<T>, previous: T): T {
  return typeof updater === 'function' ? (updater as (old: T) => T)(previous) : updater;
}

// Служебная колонка с кнопками — добавляется автоматически и всегда последняя
const actionsColumn = {
  id: 'actions',
  enableSorting: false,
  header: () => null,
  cell: () => null
} as ColumnDef<typeof features, TData>;

const allColumns = computed<ColumnDef<typeof features, TData>[]>(() =>
  slots.actions ? [...props.columns, actionsColumn] : props.columns
);

const table = useTable({
  features,
  get data() {
    return props.data;
  },
  get columns() {
    return allColumns.value;
  },
  getRowId: props.getRowId,
  state: {
    get sorting() {
      return sorting.value;
    }
  },
  onSortingChange: (updater) => {
    sorting.value = resolveUpdater(updater, sorting.value);
  }
});
</script>

<template>
  <div class="rounded-md border">
    <Table>
      <TableHeader>
        <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
          <TableHead
            v-for="header in headerGroup.headers"
            :key="header.id"
            :class="
              cn(
                header.column.id === 'actions' && 'w-px',
                alignRight?.includes(header.column.id) && 'text-right'
              )
            "
            :aria-sort="
              header.column.getIsSorted() === 'asc'
                ? 'ascending'
                : header.column.getIsSorted() === 'desc'
                  ? 'descending'
                  : undefined
            "
          >
            <template v-if="!header.isPlaceholder">
              <!-- Сортируемая колонка: заголовок превращается в кнопку.
                   Отключить для конкретной колонки: enableSorting: false -->
              <Button
                v-if="header.column.getCanSort()"
                variant="ghost"
                size="sm"
                :class="cn('h-8', alignRight?.includes(header.column.id) ? '-mr-3' : '-ml-3')"
                @click="header.column.toggleSorting(header.column.getIsSorted() === 'asc')"
              >
                <FlexRender :header="header" />
                <i
                  v-if="header.column.getIsSorted() === 'asc'"
                  class="mdi mdi-sort-ascending h-4 w-4"
                ></i>
                <i
                  v-else-if="header.column.getIsSorted() === 'desc'"
                  class="mdi mdi-sort-descending h-4 w-4"
                ></i>
                <i v-else class="mdi mdi-sort h-4 w-4 opacity-50"></i>
              </Button>
              <FlexRender v-else :header="header" />
            </template>
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <template v-if="table.getRowModel().rows.length">
          <!-- group: нужен, чтобы дочерние элементы реагировали на hover строки -->
          <TableRow v-for="row in table.getRowModel().rows" :key="row.id" class="group">
            <TableCell
              v-for="cell in row.getAllCells()"
              :key="cell.id"
              :class="[
                alignRight?.includes(cell.column.id) ? 'flex justify-end text-right' : undefined,
                'table-cell'
              ]"
            >
              <div
                v-if="cell.column.id === 'actions'"
                class="flex items-center justify-end gap-1 whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 [@media(hover:none)]:opacity-100"
              >
                <slot name="actions" :row="row.original" />
              </div>
              <FlexRender v-else :cell="cell" />
            </TableCell>
          </TableRow>
        </template>

        <TableRow v-else>
          <TableCell :colspan="allColumns.length" class="h-24 text-center text-muted-foreground">
            <slot name="empty">Нет данных</slot>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
</template>

<!-- <style lang="scss">
.table-cell {
  text-wrap: balance;
}
</style> -->
