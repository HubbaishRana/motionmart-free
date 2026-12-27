<!-- Flare Toggle · Motionmart · Betta pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FlareToggle v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFlareToggle, type FlareToggle, type FlareToggleOptions } from './flare-toggle';

const props = defineProps<Partial<FlareToggleOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FlareToggle | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFlareToggle(host.value!, options as FlareToggleOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
