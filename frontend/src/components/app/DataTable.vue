<script setup lang="ts">
import { DataTable, Column } from 'primevue';
import { Button } from '@/components/ui/button';

const props = defineProps<{
  data: Array<unknown> | null;
  columns: Record<'field' | 'header', string>[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  add: [void];
  edit: [id: string];
  delete: [id: string];
}>();
</script>

<template>
  <DataTable
    class="Data-table"
    :value="props.data"
    :loading="props.loading"
    tableStyle="min-width: 50rem"
  >
    <template #header>
      <div class="datatable-header">
        <div class="left-side">
          <slot name="header-left"></slot>
        </div>
        <div class="right-side">
          <slot name="header-right">
            <Button size="sm" @click="emit('add')">
              <span><i class="mdi mdi-plus-circle-outline"></i>&nbsp;Добавить</span>
            </Button>
          </slot>
        </div>
      </div>
    </template>
    <template #empty>
      <p class="b-text--nullish">Нет данных</p>
    </template>
    <Column
      v-for="col in props.columns"
      :key="`${col.field}=${col.field}`"
      :field="col.field"
      :header="col.header"
      sortable
    >
      <template #body="slotProps" v-if="$slots[col.field]">
        <slot :name="col.field" :data="slotProps.data[col.field]"></slot>
      </template>
    </Column>
    <Column>
      <template #body="slotProps">
        <div class="table-controls">
          <slot name="controls" :data="slotProps.data">
            <Button size="sm" @click="emit('edit', slotProps.data._id)">
              <span><i class="mdi mdi-text-box-edit-outline"></i>&nbsp;Изменить</span>
            </Button>
            <Button size="sm" @click="emit('delete', slotProps.data._id)">
              <span><i class="mdi mdi-close"></i>&nbsp;Удалить</span>
            </Button>
          </slot>
        </div>
      </template>
    </Column>
  </DataTable>
</template>

<style lang="scss">
.Data-table.p-datatable {
  .datatable-header {
    display: flex;
    gap: 0.5rem;
    width: 100%;

    .right-side {
      margin-left: auto;
    }

    .right-side,
    .left-side {
      align-self: flex-end;
    }
  }

  .table-controls {
    display: flex;
    gap: 0.5rem;
    justify-self: end;
  }

  .p-datatable-tbody tr .table-controls {
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.1s ease,
      visibility 0.1s ease;
  }

  .p-datatable-tbody tr:hover {
    background-color: initial;

    & .table-controls {
      opacity: 1;
      visibility: visible;
    }
  }
}
</style>
