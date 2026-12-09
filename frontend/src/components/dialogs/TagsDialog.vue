<script setup lang="ts">
import type { Tag } from '@/types/Tags';
import { ref } from 'vue';
import {
  Input,
  Label,
  Textarea,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from '@/components/ui';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';

const props = defineProps<{
  init?: Partial<Tag>;
}>();

const emit = defineEmits(['apply', 'cancel']);

const form = ref<Partial<Tag>>({
  name: '',
  description: '',
  allowedFor: 'all'
});

if (props.init) {
  Object.assign(form.value, props.init);
}

const selectOptions = [
  {
    label: 'Все',
    value: 'all'
  },
  {
    label: 'Нутриент',
    value: 'nutrient'
  },
  {
    label: 'Ингредиент',
    value: 'ingredient'
  },
  {
    label: 'Рецепт',
    value: 'recipe'
  },
  {
    label: 'Пользователь',
    value: 'user'
  }
];
</script>

<template>
  <section class="flex flex-col gap-2 p-2">
    <div class="flex gap-2">
      <div class="flex flex-col gap-2 w-full">
        <Label for="name" class="pl-1">Название</Label>
        <Input id="name" v-model="form.name" />
      </div>
      <div class="flex flex-col gap-2 w-60">
        <Label for="allowedFor" class="pl-1">Доступно для</Label>
        <Select id="allowedFor" v-model="form.allowedFor">
          <SelectTrigger class="w-full overflow-hidden">
            <SelectValue class="truncate" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="type in selectOptions" :key="type.label" :value="type.value">
              {{ type.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    <div class="flex flex-col gap-2 mt-2">
      <Label for="description" class="pl-1">Описание</Label>
      <Textarea id="description" v-model="form.description" />
    </div>

    <DialogFooter @apply="emit('apply', form)" @cancel="emit('cancel')" />
  </section>
</template>
