<!-- Feedline How · Motionmart · Feedline pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FeedlineHow v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFeedlineHow, type FeedlineHow, type FeedlineHowOptions } from './feedline-how';

const props = defineProps<Partial<FeedlineHowOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FeedlineHow | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFeedlineHow(host.value!, options as FeedlineHowOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
