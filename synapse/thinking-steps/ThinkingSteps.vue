<!-- Thinking Steps · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createThinkingSteps, type ThinkingSteps } from './thinking-steps';

const props = defineProps<{ accent?: string; steps: string[]; current?: number; label?: string }>();
const host = ref<HTMLElement>();
let api: ThinkingSteps | undefined;

onMounted(() => {
  const { accent: _accent, ...options } = props;
  api = createThinkingSteps(host.value!, options as never);
});
watch(() => props.current, (i) => i !== undefined && api?.setCurrent(i));
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
