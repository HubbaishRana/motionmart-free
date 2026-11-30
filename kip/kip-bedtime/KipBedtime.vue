<!-- Kip Bedtime · Motionmart · Kip pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <KipBedtime v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKipBedtime, type KipBedtime, type KipBedtimeOptions } from './kip-bedtime';

const props = defineProps<Partial<KipBedtimeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KipBedtime | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKipBedtime(host.value!, options as KipBedtimeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
