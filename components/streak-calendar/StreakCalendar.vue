<!-- Streak Calendar · Motionmart · Questline pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <StreakCalendar v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createStreakCalendar, type StreakCalendar, type StreakCalendarOptions } from './streak-calendar';

const props = defineProps<Partial<StreakCalendarOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: StreakCalendar | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createStreakCalendar(host.value!, options as StreakCalendarOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
