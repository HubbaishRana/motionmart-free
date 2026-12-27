<!-- Gyroscope Loader · Motionmart · Interlude pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <GyroscopeLoader v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createGyroscopeLoader, type GyroscopeLoader, type GyroscopeLoaderOptions } from './gyroscope-loader';

const props = defineProps<Partial<GyroscopeLoaderOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: GyroscopeLoader | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createGyroscopeLoader(host.value!, options as GyroscopeLoaderOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
