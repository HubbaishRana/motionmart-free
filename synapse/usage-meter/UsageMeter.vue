<!-- Usage Meter · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createUsageMeter, type UsageMeter } from './usage-meter';

const props = defineProps<{ accent?: string; used: number; total: number; label?: string; note?: string }>();
const host = ref<HTMLElement>();
let api: UsageMeter | undefined;

onMounted(() => {
  const { accent: _accent, ...options } = props;
  api = createUsageMeter(host.value!, options as never);
});
watch(() => [props.used, props.total], () => api?.set(props.used, props.total));
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
