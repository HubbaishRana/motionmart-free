<!-- Negative Home · Motionmart · Negative pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <NegativeHome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createNegativeHome, type NegativeHome, type NegativeHomeOptions } from './negative-home';

const props = defineProps<Partial<NegativeHomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: NegativeHome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createNegativeHome(host.value!, options as NegativeHomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
