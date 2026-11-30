<!-- Prism Logos · Motionmart · Prism pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <PrismLogos v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPrismLogos, type PrismLogos, type PrismLogosOptions } from './prism-logos';

const props = defineProps<Partial<PrismLogosOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PrismLogos | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPrismLogos(host.value!, options as PrismLogosOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
