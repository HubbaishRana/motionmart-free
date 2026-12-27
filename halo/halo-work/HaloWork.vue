<!-- Halo Work · Motionmart · Halo pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <HaloWork v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createHaloWork, type HaloWork, type HaloWorkOptions } from './halo-work';

const props = defineProps<Partial<HaloWorkOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: HaloWork | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createHaloWork(host.value!, options as HaloWorkOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
