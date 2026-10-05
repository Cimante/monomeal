<script setup lang="ts">
import type { IIngredient } from '@/types/Ingredient';
import type { INutrient, INutrientAmount } from '@/types/Nutrient';
import { reactive, onBeforeMount, isReadonly, toRaw } from 'vue';
import {
  InputText,
  InputNumber,
  IftaLabel,
  ToggleButton,
  DataTable,
  Column,
  Divider
} from 'primevue';

import { useStore } from '@/store/nutrientStore';
import Editor from '@/components/TextEditor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';

type TNutrientListItem = {
  _id: string;
  name: string;
  amount: INutrientAmount['amount'];
  units: string;
};

const props = withDefaults(
  defineProps<{
    init?: IIngredient;
  }>(),
  {}
);

const emit = defineEmits(['apply', 'cancel']);

const nutrientStore = useStore();

const state = reactive(Object.assign({ isNew: true }, props.init));
const nutrientsList = reactive<TNutrientListItem[]>([]);

const getNutrientsList = (): TNutrientListItem[] => {
  return nutrientStore.nutrients.reduce((acc: TNutrientListItem[], curr: INutrient) => {
    acc.push({
      name: curr.name,
      amount: { min: null, max: null },
      _id: curr._id,
      units: curr.units
    });
    return acc;
  }, []);
};

const restoreNutrientsAmount = () => {
  nutrientsList.forEach((n) => {
    n.amount = {
      min: null,
      max: null
    };

    if (props.init?.nutrients[n.name]?.amount) {
      let amount = toRaw(props.init?.nutrients[n.name].amount);
      if (typeof amount === 'number') {
        n.amount = {
          min: amount,
          max: amount
        };
      } else {
        n.amount = amount;
      }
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
  <section class="IngredientDialog">
    <div class="form-modal">
      <div class="form-col">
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
      </div>
      <div class="form-col">
        <section class="form-item nutrients-table">
          <h5 class="b-heading">Нутриенты на 100 грамм продукта</h5>
          <Divider />
          <ScrollArea style="height: 517px; --p-scrollarea-viewport-padding: 3px" mask>
            <ScrollAreaViewport>
              <ScrollAreaContent>
                <DataTable :value="nutrientsList">
                  <Column field="name" header="Название"></Column>
                  <Column field="amount" header="Количество">
                    <template #body="slotProps">
                      <InputNumber
                        type="number"
                        v-model="slotProps.data.amount.min"
                        :min="0"
                        :maxFractionDigits="3"
                        size="small"
                        :suffix="`&nbsp;${slotProps.data.units}`"
                        @input="(e) => (slotProps.data.amount.max = e.value)"
                      />
                      <span>&nbsp;—&nbsp;</span>
                      <InputNumber
                        type="number"
                        v-model="slotProps.data.amount.max"
                        :min="0"
                        :maxFractionDigits="3"
                        size="small"
                        :suffix="`&nbsp;${slotProps.data.units}`"
                        @input="
                          (e) =>
                            typeof e.value === 'number' &&
                            e.value < slotProps.data.amount.min &&
                            (slotProps.data.amount.min = e.value)
                        "
                      />
                    </template>
                  </Column>
                </DataTable>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaScrollbar orientation="vertical">
              <ScrollAreaHandle />
            </ScrollAreaScrollbar>
          </ScrollArea>
        </section>
      </div>
    </div>

    <Divider />
    <DialogFooter @apply="applyHandler" @cancel="emit('cancel')" />
  </section>
</template>

<style lang="scss">
.IngredientDialog {
  & > .form-modal {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr;
    gap: 0 1rem;
  }

  .toggle-btn {
    width: 100%;
    height: 100%;
  }

  .nutrients-table {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;

    .p-inputnumber-input {
      max-width: 80px;
    }
  }
}
</style>
