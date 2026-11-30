<!-- Spotlight Expand · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SpotlightExpand v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSpotlightExpand, type SpotlightExpand, type SpotlightExpandOptions } from './spotlight-expand';

const props = defineProps<Partial<SpotlightExpandOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SpotlightExpand | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSpotlightExpand(host.value!, options as SpotlightExpandOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
