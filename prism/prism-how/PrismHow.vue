<!-- Prism How · Motionmart · Prism pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <PrismHow v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPrismHow, type PrismHow, type PrismHowOptions } from './prism-how';

const props = defineProps<Partial<PrismHowOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PrismHow | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPrismHow(host.value!, options as PrismHowOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
