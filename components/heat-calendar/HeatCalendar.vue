<!-- Heat Calendar · Motionmart · Signal pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <HeatCalendar v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createHeatCalendar, type HeatCalendar, type HeatCalendarOptions } from './heat-calendar';

const props = defineProps<Partial<HeatCalendarOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: HeatCalendar | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createHeatCalendar(host.value!, options as HeatCalendarOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
