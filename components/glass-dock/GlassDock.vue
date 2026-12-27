<!-- Glass Dock · Motionmart · Liquid Glass pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <GlassDock v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createGlassDock, type GlassDock, type GlassDockOptions } from './glass-dock';

const props = defineProps<Partial<GlassDockOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: GlassDock | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createGlassDock(host.value!, options as GlassDockOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
