<!-- Feedline Home · Motionmart · Feedline pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FeedlineHome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFeedlineHome, type FeedlineHome, type FeedlineHomeOptions } from './feedline-home';

const props = defineProps<Partial<FeedlineHomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FeedlineHome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFeedlineHome(host.value!, options as FeedlineHomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
