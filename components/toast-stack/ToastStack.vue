<!-- Toast Stack · Motionmart · Herald pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <ToastStack v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createToastStack, type ToastStack, type ToastStackOptions } from './toast-stack';

const props = defineProps<Partial<ToastStackOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: ToastStack | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createToastStack(host.value!, options as ToastStackOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
