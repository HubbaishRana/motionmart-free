<!-- Prompt Box · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { accentStyle, createPromptBox, type PromptBox } from './prompt-box';

const props = defineProps<{ accent?: string; placeholder?: string; label?: string; onSubmit?: (text: string) => unknown }>();
const host = ref<HTMLElement>();
let api: PromptBox | undefined;

onMounted(() => {
  const { accent: _accent, ...options } = props;
  api = createPromptBox(host.value!, options as never);
});

onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
