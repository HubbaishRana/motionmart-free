<!-- Negative Series · Motionmart · Negative pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <NegativeSeries v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createNegativeSeries, type NegativeSeries, type NegativeSeriesOptions } from './negative-series';

const props = defineProps<Partial<NegativeSeriesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: NegativeSeries | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createNegativeSeries(host.value!, options as NegativeSeriesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
