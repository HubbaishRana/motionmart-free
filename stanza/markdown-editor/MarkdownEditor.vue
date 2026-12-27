<!-- Markdown Editor · Motionmart · Stanza pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MarkdownEditor v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMarkdownEditor, type MarkdownEditor, type MarkdownEditorOptions } from './markdown-editor';

const props = defineProps<Partial<MarkdownEditorOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MarkdownEditor | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMarkdownEditor(host.value!, options as MarkdownEditorOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
