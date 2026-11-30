<!-- Fortnight Schedule · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightSchedule v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightSchedule, type FortnightSchedule, type FortnightScheduleOptions } from './fortnight-schedule';

const props = defineProps<Partial<FortnightScheduleOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightSchedule | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightSchedule(host.value!, options as FortnightScheduleOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
