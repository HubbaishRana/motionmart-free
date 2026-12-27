<!-- Date Picker · Motionmart · Daybook pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <DatePicker v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createDatePicker, type DatePicker, type DatePickerOptions } from './date-picker';

const props = defineProps<Partial<DatePickerOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: DatePicker | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createDatePicker(host.value!, options as DatePickerOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
