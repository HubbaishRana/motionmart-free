<!-- Negative Work · Motionmart · Negative pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <NegativeWork v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createNegativeWork, type NegativeWork, type NegativeWorkOptions } from './negative-work';

const props = defineProps<Partial<NegativeWorkOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: NegativeWork | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createNegativeWork(host.value!, options as NegativeWorkOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
