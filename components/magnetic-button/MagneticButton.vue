<!-- Magnetic Button · Motionmart · Hover FX pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MagneticButton v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMagneticButton, type MagneticButton, type MagneticButtonOptions } from './magnetic-button';

const props = defineProps<Partial<MagneticButtonOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MagneticButton | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMagneticButton(host.value!, options as MagneticButtonOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
