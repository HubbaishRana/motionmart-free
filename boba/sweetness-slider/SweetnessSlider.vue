<!-- Sweetness Slider · Motionmart · Boba pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SweetnessSlider v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSweetnessSlider, type SweetnessSlider, type SweetnessSliderOptions } from './sweetness-slider';

const props = defineProps<Partial<SweetnessSliderOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SweetnessSlider | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSweetnessSlider(host.value!, options as SweetnessSliderOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
