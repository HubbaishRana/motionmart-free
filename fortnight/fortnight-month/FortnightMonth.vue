<!-- Fortnight Month · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightMonth v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightMonth, type FortnightMonth, type FortnightMonthOptions } from './fortnight-month';

const props = defineProps<Partial<FortnightMonthOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightMonth | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightMonth(host.value!, options as FortnightMonthOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
