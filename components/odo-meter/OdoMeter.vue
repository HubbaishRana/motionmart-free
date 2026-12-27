<!-- Odo Meter · Motionmart · Odo pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <OdoMeter v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createOdoMeter, type OdoMeter, type OdoMeterOptions } from './odo-meter';

const props = defineProps<Partial<OdoMeterOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: OdoMeter | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createOdoMeter(host.value!, options as OdoMeterOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
