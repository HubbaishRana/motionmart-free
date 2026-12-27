<!-- Mise Reserve · Motionmart · Mise pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MiseReserve v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMiseReserve, type MiseReserve, type MiseReserveOptions } from './mise-reserve';

const props = defineProps<Partial<MiseReserveOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MiseReserve | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMiseReserve(host.value!, options as MiseReserveOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
