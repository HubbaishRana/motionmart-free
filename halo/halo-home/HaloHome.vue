<!-- Halo Home · Motionmart · Halo pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <HaloHome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createHaloHome, type HaloHome, type HaloHomeOptions } from './halo-home';

const props = defineProps<Partial<HaloHomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: HaloHome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createHaloHome(host.value!, options as HaloHomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
