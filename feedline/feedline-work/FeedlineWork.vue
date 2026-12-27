<!-- Feedline Work · Motionmart · Feedline pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FeedlineWork v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFeedlineWork, type FeedlineWork, type FeedlineWorkOptions } from './feedline-work';

const props = defineProps<Partial<FeedlineWorkOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FeedlineWork | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFeedlineWork(host.value!, options as FeedlineWorkOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
