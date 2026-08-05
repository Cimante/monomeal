<script setup lang="ts">
import Editor from 'primevue/editor';

const props = defineProps({
  placeholder: {
    type: String,
    default: ''
  },
  height: {
    type: String,
    default: '30rem'
  }
});

const data = defineModel<string>();
</script>

<template>
  <Editor v-model="data" :editorStyle="{ height: props.height }" :placeholder="props.placeholder">
    <template #toolbar>
      <span class="ql-formats">
        <button class="ql-bold"></button>
        <button class="ql-italic"></button>
        <button class="ql-underline"></button>
        <button class="ql-strike"></button>
      </span>
      <span class="ql-formats">
        <button class="ql-list" value="bullet" type="button"></button>
        <button class="ql-list" value="ordered" type="button"></button>
        <button class="ql-blockquote"></button>
      </span>
      <span class="ql-formats">
        <button class="ql-clean"></button>
      </span>
    </template>
  </Editor>
</template>
