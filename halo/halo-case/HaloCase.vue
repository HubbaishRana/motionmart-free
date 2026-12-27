<!-- Halo Case · Motionmart · Halo pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <HaloCase v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createHaloCase, type HaloCase, type HaloCaseOptions } from './halo-case';

const props = defineProps<Partial<HaloCaseOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: HaloCase | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createHaloCase(host.value!, options as HaloCaseOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
