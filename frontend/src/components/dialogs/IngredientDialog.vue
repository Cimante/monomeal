<script setup lang="ts">
import type { Ingredient } from '@/types/Ingredient';
import type { Nutrient, NutrientListItem } from '@/types/Nutrient';
import { reactive, onBeforeMount, toRaw } from 'vue';
import { Separator, Toggle } from '@/components/ui';

import { useStore } from '@/store/nutrientStore';
import Editor from '@/components/app/TextEditor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';

import { columns } from '@/components/app/Ingredients/dialogColumns';
import DataTable from '@/components/app/DataTable/DataTable.vue';

const props = withDefaults(
  defineProps<{
    init?: Ingredient;
  }>(),
  {}
);

const emit = defineEmits(['apply', 'cancel']);

const nutrientStore = useStore();

const state = reactive<Ingredient>(Object.assign({ filled: false }, props.init));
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
      <div class="flex flex-col gap-2">
        <div class="flex gap-1 items-end">
          <div class="flex flex-col gap-1 grow">
            <Label for="name" class="pl-1">Название</Label>
            <Input id="name" class="w-full" v-model="state.name" />
          </div>
          <Toggle
            class="Toggle min-w-0"
            variant="outline"
            v-model="state.filled"
            :class="{ customActive: state.filled }"
          >
            Заполнен
          </Toggle>
        </div>
        <section class="form-item">
          <Editor v-model="state.description" />
        </section>
      </div>
      <div class="form-col">
        <section class="form-item nutrients-table">
          <h5 class="b-heading">Нутриенты на 100 грамм продукта</h5>
          <Separator class="my-2" />
          <ScrollArea style="height: 517px; --p-scrollarea-viewport-padding: 3px" mask>
            <ScrollAreaViewport>
              <ScrollAreaContent>
                <!-- <DataTable :value="nutrientsList">
                  <Column field="name" header="Название">
                    <template #body="slotProps">
                      {{ slotProps.data.name }},&nbsp;{{ slotProps.data.units }}
                    </template>
                  </Column>
                  <Column field="amount" header="Количество">
                    <template #body="slotProps">
                      <RangeNumbers v-model="slotProps.data.amount" />
                    </template>
                  </Column>
                </DataTable> -->
                <DataTable :columns="columns" :data="nutrientsList" />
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

  .p-scrollarea {
    border: none;
  }

  .p-scrollarea-viewport {
    padding: unset;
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

  .Toggle {
    transition: all 0.3s;

    &.customActive {
      border-color: var(--primary);
    }
  }
}
</style>
