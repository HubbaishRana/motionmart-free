<!-- Fortnight Week · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightWeek v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightWeek, type FortnightWeek, type FortnightWeekOptions } from './fortnight-week';

const props = defineProps<Partial<FortnightWeekOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightWeek | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightWeek(host.value!, options as FortnightWeekOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
