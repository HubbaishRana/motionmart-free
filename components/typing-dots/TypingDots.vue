<!-- Typing Dots · Motionmart · Chatter pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <TypingDots v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createTypingDots, type TypingDots, type TypingDotsOptions } from './typing-dots';

const props = defineProps<Partial<TypingDotsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: TypingDots | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createTypingDots(host.value!, options as TypingDotsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
