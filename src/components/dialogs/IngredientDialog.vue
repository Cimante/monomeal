<script setup lang="ts">
import type { IIngredient } from '@/types/Ingredient';
import type { INutrient } from '@/types/Nutrient';
import { reactive, onBeforeMount } from 'vue';
import {
  InputText,
  InputNumber,
  IftaLabel,
  Button,
  ToggleButton,
  DataTable,
  Column,
  Divider
} from 'primevue';

import { useStore } from '@/store/nutrientStore';
import Editor from '@/components/Editor.vue';

type TNutrientListItem = {
  _id: string;
  name: string;
  amount: number;
  units: string;
};

const props = withDefaults(
  defineProps<{
    init?: IIngredient;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const nutrientStore = useStore();

const state = reactive(Object.assign({ isNew: true }, props.init));
const nutrientsList: TNutrientListItem[] = reactive([]);

const restoreHandler = () => {
  Object.assign(state, props.init);
  restoreNutrientsAmount();
};

const getNutrientsList = (): TNutrientListItem[] => {
  return nutrientStore.nutrients.reduce((acc: TNutrientListItem[], curr: INutrient) => {
    acc.push({ name: curr.name, amount: 0, _id: curr._id, units: curr.units });
    return acc;
  }, []);
};

const restoreNutrientsAmount = () => {
  nutrientsList.forEach((n) => {
    if (props.init?.nutrients[n.name]?.amount) {
      n.amount = props.init?.nutrients[n.name].amount;
    } else {
      n.amount = 0;
    }
  });
};

onBeforeMount(async () => {
  if (nutrientStore.nutrients.length === 0) {
    await nutrientStore.loadNutrients();
  }

  nutrientsList.push(...getNutrientsList());
  restoreNutrientsAmount();
});

// Склеиваем данные и отправляем наверх
const applyHandler = () => {
  const nutrients = nutrientsList.reduce(
    (acc: IIngredient['nutrients'], curr: TNutrientListItem) => {
      acc[curr.name] = {
        amount: curr.amount,
        _id: curr._id
      };
      return acc;
    },
    {}
  );

  state.nutrients = nutrients;
  emit('apply', state);
};
</script>

<template>
  <section class="IngredientDialog form-modal">
    <div class="form-row">
      <IftaLabel class="form-item row-75">
        <label for="name">Название</label>
        <InputText id="name" type="text" v-model="state.name" fluid />
      </IftaLabel>
      <div class="form-item row-25">
        <ToggleButton
          class="toggle-btn"
          v-model="state.isNew"
          onLabel="Новый"
          offLabel="Заполнен"
        />
      </div>
    </div>
    <section class="form-item">
      <Editor v-model="state.description" />
    </section>
    <IftaLabel class="form-item">
      <label for="labels">Метки</label>
      <InputText id="labels" type="text" v-model="state.labels" fluid />
    </IftaLabel>
    <section class="form-item nutrients-table">
      <Divider />
      <h5 class="b-heading">Нутриенты на 100 грамм продукта</h5>
      <br />
      <DataTable :value="nutrientsList" size="small">
        <Column field="name" header="Название"></Column>
        <Column field="amount" header="Количество">
          <template #body="slotProps">
            <InputNumber type="number" v-model="slotProps.data.amount" :min="0" />
            <span>&nbsp;{{ slotProps.data.units }}</span>
          </template>
        </Column>
      </DataTable>
    </section>
    <section class="form-footer">
      <Button
        v-if="props.init"
        class="form-restore"
        severity="info"
        variant="text"
        rounded
        icon="mdi mdi-restore"
        title="Сбросить изменения"
        @click="restoreHandler"
      ></Button>
      <Button
        label="Отменить"
        class="p-button-secondary"
        severity="secondary"
        @click="emit('cancel')"
      />
      <Button label="Сохранить" class="p-button-success" severity="success" @click="applyHandler" />
    </section>
  </section>
</template>

<style lang="scss">
.form-modal {
  .form-row {
    .form-item {
      &.row-75 {
        flex-basis: 75%;
      }

      &.row-25 {
        flex-basis: 25%;
      }
    }
  }

  .toggle-btn {
    width: 100%;
    height: 100%;
  }

  .nutrients-table {
    position: relative;
    height: 280px;
    overflow-y: scroll;
  }
}
</style>
