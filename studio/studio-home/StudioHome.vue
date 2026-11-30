<!-- Studio Home · Motionmart · Studio pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <StudioHome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createStudioHome, type StudioHome, type StudioHomeOptions } from './studio-home';

const props = defineProps<Partial<StudioHomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: StudioHome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createStudioHome(host.value!, options as StudioHomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
