<!-- Rich Text Editor · Motionmart · Stanza pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <RichTextEditor v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createRichTextEditor, type RichTextEditor, type RichTextEditorOptions } from './rich-text-editor';

const props = defineProps<Partial<RichTextEditorOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: RichTextEditor | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createRichTextEditor(host.value!, options as RichTextEditorOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
