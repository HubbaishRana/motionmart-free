<!-- Fortnight Event · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightEvent v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightEvent, type FortnightEvent, type FortnightEventOptions } from './fortnight-event';

const props = defineProps<Partial<FortnightEventOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightEvent | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightEvent(host.value!, options as FortnightEventOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
