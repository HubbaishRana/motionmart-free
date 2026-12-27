<!-- Bubble Badge · Motionmart · Betta pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <BubbleBadge v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createBubbleBadge, type BubbleBadge, type BubbleBadgeOptions } from './bubble-badge';

const props = defineProps<Partial<BubbleBadgeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: BubbleBadge | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createBubbleBadge(host.value!, options as BubbleBadgeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
