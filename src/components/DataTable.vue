<script setup lang="ts">
import { watch } from 'vue';
import { DataTable, Column, Button } from 'primevue';

const props = defineProps<{
  data: Array<unknown>;
  columns: Record<'field' | 'header', string>[];
}>();

const emit = defineEmits(['edit', 'delete', 'add']);
</script>

<template>
  <DataTable :value="props.data" tableStyle="min-width: 50rem">
    <template #header>
      <div class="datatable-header">
        <div class="left-side">
          <slot name="header-left"></slot>
        </div>
        <div class="right-side">
          <slot name="header-right">
            <Button
              label="Добавить"
              severity="success"
              size="small"
              icon="mdi mdi-plus-circle-outline"
              @click="emit('add')"
            ></Button>
          </slot>
        </div>
      </div>
    </template>
    <Column
      v-for="col in props.columns"
      :key="`${col.field}=${col.field}`"
      :field="col.field"
      :header="col.header"
    ></Column>
    <Column>
      <template #body="slotProps">
        <div class="table-controls">
          <Button
            size="small"
            label="Изменить"
            severity="warn"
            icon="mdi mdi-text-box-edit-outline"
            @click="emit('edit', slotProps.data)"
          ></Button>
          <Button
            size="small"
            label="Удалить"
            severity="danger"
            icon="mdi mdi-close"
            @click="emit('delete', slotProps.data)"
          ></Button>
        </div>
      </template>
    </Column>
  </DataTable>
</template>
