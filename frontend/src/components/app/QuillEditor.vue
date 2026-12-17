<script setup lang="ts">
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';

const text = defineModel<string>({ default: '' });
</script>

<template>
  <QuillEditor
    class="Editor grow border-input"
    toolbar="minimal"
    v-model:content="text"
    contentType="html"
  />
</template>

<style lang="scss">
.Editor {
  --round: calc(var(--spacing) * 2);
  border-radius: 0 0 var(--round) var(--round);
}

.ql-toolbar.ql-snow {
  --round: calc(var(--spacing) * 2);
  border-radius: var(--round) var(--round) 0 0;
  border-color: var(--input);
}

.ql-container.ql-snow {
  height: revert-layer;
  font-family: 'Haffer vf', Helvetica, Arial, sans-serif;
  border-color: var(--input);
}

.ql-editor.ql-blank {
  --round: calc(var(--spacing) * 2);
  border-radius: 0 0 var(--round) var(--round);
}

.ql-editor {
  font-family: 'Haffer vf', Helvetica, Arial, sans-serif;
}
</style>
