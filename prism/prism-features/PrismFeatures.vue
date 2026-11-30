<!-- Prism Features · Motionmart · Prism pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <PrismFeatures v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPrismFeatures, type PrismFeatures, type PrismFeaturesOptions } from './prism-features';

const props = defineProps<Partial<PrismFeaturesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PrismFeatures | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPrismFeatures(host.value!, options as PrismFeaturesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
