<!-- Copy Button · Motionmart · Ditto pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <CopyButton v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createCopyButton, type CopyButton, type CopyButtonOptions } from './copy-button';

const props = defineProps<Partial<CopyButtonOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: CopyButton | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createCopyButton(host.value!, options as CopyButtonOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
