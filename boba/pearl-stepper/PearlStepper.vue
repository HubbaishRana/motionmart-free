<!-- Pearl Stepper · Motionmart · Boba pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <PearlStepper v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPearlStepper, type PearlStepper, type PearlStepperOptions } from './pearl-stepper';

const props = defineProps<Partial<PearlStepperOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PearlStepper | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPearlStepper(host.value!, options as PearlStepperOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
