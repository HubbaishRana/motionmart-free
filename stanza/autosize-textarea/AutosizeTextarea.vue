<!-- Autosize Textarea · Motionmart · Stanza pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <AutosizeTextarea v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createAutosizeTextarea, type AutosizeTextarea, type AutosizeTextareaOptions } from './autosize-textarea';

const props = defineProps<Partial<AutosizeTextareaOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: AutosizeTextarea | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createAutosizeTextarea(host.value!, options as AutosizeTextareaOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
