<script setup lang="ts">
import type { Ingredient } from '@/types/Ingredient';
import type { Nutrient, NutrientListItem } from '@/types/Nutrient';
import { reactive, onBeforeMount, toRaw, watch } from 'vue';
import {
  Separator,
  Toggle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ScrollArea,
  Label,
  Input
} from '@/components/ui';

import RangeNumbers from '@/components/app/layout/RangeNumbers.vue';
import { useNutrientStore } from '@/store/nutrientStore';
import Editor from '@/components/app/QuillEditor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';
import TagList from '@/components/app/TagList.vue';

const props = withDefaults(
  defineProps<{
    init?: Ingredient;
  }>(),
  {}
);

const emit = defineEmits(['apply', 'cancel']);

const nutrientStore = useNutrientStore();

const state = reactive<Ingredient>(Object.assign({ filled: false }, props.init));
const nutrientsList = reactive<NutrientListItem[]>([]);

const getNutrientsList = (): NutrientListItem[] => {
  return nutrientStore.nutrients
    .reduce((acc: NutrientListItem[], curr: Nutrient) => {
      acc.push({
        _id: curr._id,
        name: curr.name,
        type: curr.type,
        units: curr.units,
        amount: { min: null, max: null },
        fullOrder: curr.fullOrder
      });
      return acc;
    }, [])
    .sort((a, b) => a.fullOrder - b.fullOrder);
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

watch(
  () => state.labels,
  (l) => {
    console.log('watch >> ', l);
  },
  {
    deep: true
  }
);
</script>

<template>
  <section class="IngredientDialog flex flex-col">
    <div class="form-modal grid grid-cols-2 grid-rows-1 pb-4">
      <div class="flex flex-col h-full min-h-0">
        <div class="flex gap-1 items-end mb-2">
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
        <Editor v-model="state.description" />
        <TagList class="mt-2" v-model="state.labels" allowedFor="ingredient">
          <template #title>Метки</template>
        </TagList>
      </div>
      <div class="form-col">
        <section class="form-item nutrients-table">
          <h5 class="b-heading">Нутриенты на 100 грамм продукта</h5>
          <Separator class="my-2" />
          <ScrollArea class="h-130 border rounded-md">
            <Table class="ingredients-table px-4">
              <TableHeader>
                <TableRow>
                  <TableHead>Название</TableHead>
                  <TableHead class="text-right">Количество</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow v-for="item in nutrientsList" :key="item._id">
                  <TableCell>
                    <span>{{ item.name }}, {{ item.units }}</span>
                  </TableCell>
                  <TableCell class="flex justify-end">
                    <RangeNumbers v-model="item.amount" />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ScrollArea>
        </section>
      </div>
    </div>

    <DialogFooter @apply="applyHandler" @cancel="emit('cancel')" />
  </section>
</template>

<style lang="scss">
.IngredientDialog {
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
