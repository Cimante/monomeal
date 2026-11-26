<script setup lang="ts">
import type { Ingredient } from '@/types/Ingredient';
import type { Nutrient, NutrientAmount, NutrientType } from '@/types/Nutrient';
import { reactive, onBeforeMount, toRaw } from 'vue';
import { ToggleButton, DataTable, Column } from 'primevue';
import { Separator } from '@/components/ui/separator';
import RangeNumbers from '@/components/app/layout/RangeNumbers.vue';

import { useStore } from '@/store/nutrientStore';
import Editor from '@/components/app/TextEditor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';

type NutrientListItem = {
  _id: string;
  name: string;
  type: NutrientType;
  amount: NutrientAmount['amount'];
  units: string;
};

const props = withDefaults(
  defineProps<{
    init?: Ingredient;
  }>(),
  {}
);

const emit = defineEmits(['apply', 'cancel']);

const nutrientStore = useStore();

const state = reactive<Ingredient>(Object.assign({ isNew: true }, props.init));
const nutrientsList = reactive<NutrientListItem[]>([]);

const getNutrientsList = (): NutrientListItem[] => {
  return nutrientStore.nutrients.reduce((acc: NutrientListItem[], curr: Nutrient) => {
    acc.push({
      name: curr.name,
      amount: { min: null, max: null },
      _id: curr._id,
      type: curr.type,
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
  const nutrients = nutrientsList.reduce((acc: Ingredient['nutrients'], curr: NutrientListItem) => {
    acc[curr.name] = {
      _id: curr._id,
      amount: curr.amount,
      type: curr.type,
      units: curr.units
    };
    return acc;
  }, {});

  state.nutrients = nutrients;
  emit('apply', state);
};
</script>

<template>
  <section class="IngredientDialog">
    <div class="form-modal">
      <div class="form-col">
        <div class="form-row">
          <div class="form-item row-75">
            <Label for="name" class="mb-1 pl-1">Название</Label>
            <Input id="name" class="w-full" v-model="state.name" />
          </div>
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
        <!-- <div class="form-item">
          <Label for="labels" class="mb-1 pl-1">Метки</Label>
          <Input id="labels" class="w-full" v-model="state.labels" />
        </div> -->
      </div>
      <div class="form-col">
        <section class="form-item nutrients-table">
          <h5 class="b-heading">Нутриенты на 100 грамм продукта</h5>
          <Separator class="my-2" />
          <ScrollArea style="height: 517px; --p-scrollarea-viewport-padding: 3px" mask>
            <ScrollAreaViewport>
              <ScrollAreaContent>
                <DataTable :value="nutrientsList">
                  <Column field="name" header="Название">
                    <template #body="slotProps">
                      {{ slotProps.data.name }},&nbsp;{{ slotProps.data.units }}
                    </template>
                  </Column>
                  <Column field="amount" header="Количество">
                    <template #body="slotProps">
                      {{ console.log(slotProps.data.amount) }}
                      <RangeNumbers
                        :defaultValues="slotProps.data.amount"
                        @change="slotProps.data.amount = $event"
                      ></RangeNumbers>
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

    <Separator class="my-2" />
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
