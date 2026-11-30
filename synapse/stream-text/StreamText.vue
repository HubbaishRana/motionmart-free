<!-- Stream Text · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { accentStyle, createStreamText, type StreamText } from './stream-text';

const props = defineProps<{ accent?: string; speed?: number }>();
const host = ref<HTMLElement>();
let api: StreamText | undefined;

onMounted(() => {
  const { accent: _accent, ...options } = props;
  api = createStreamText(host.value!, options as never);
});

onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
