<!-- Fish Loader · Motionmart · Betta pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FishLoader v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFishLoader, type FishLoader, type FishLoaderOptions } from './fish-loader';

const props = defineProps<Partial<FishLoaderOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FishLoader | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFishLoader(host.value!, options as FishLoaderOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
