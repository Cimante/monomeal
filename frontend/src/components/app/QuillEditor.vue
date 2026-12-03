<script setup lang="ts">
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';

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

const text = defineModel<string>({ default: '' });
</script>

<template>
  <QuillEditor class="Editor" toolbar="minimal" v-model:content="text" contentType="html" />
</template>

<style lang="scss">
.Editor {
  --round: calc(var(--spacing) * 2);
  border-radius: 0 0 var(--round) var(--round);
}

.ql-toolbar.ql-snow {
  --round: calc(var(--spacing) * 2);
  border-radius: var(--round) var(--round) 0 0;
  border: 1px solid var(--border);
}

.ql-container.ql-snow {
  border: 1px solid var(--border);
}

.ql-editor.ql-blank {
  --round: calc(var(--spacing) * 2);
  border-radius: 0 0 var(--round) var(--round);
}

.ql-editor {
  font-family: 'Haffer vf', Helvetica, Arial, sans-serif;
}

.ql-formats svg > .ql-stroke {
  stroke: var(--primary);
}

.ql-snow .ql-fill,
.ql-snow .ql-stroke.ql-fill {
  fill: var(--primary);
}
</style>
