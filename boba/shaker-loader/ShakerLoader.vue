<!-- Shaker Loader · Motionmart · Boba pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <ShakerLoader v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createShakerLoader, type ShakerLoader, type ShakerLoaderOptions } from './shaker-loader';

const props = defineProps<Partial<ShakerLoaderOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: ShakerLoader | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createShakerLoader(host.value!, options as ShakerLoaderOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
