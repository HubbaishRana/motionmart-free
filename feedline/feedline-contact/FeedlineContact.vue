<!-- Feedline Contact · Motionmart · Feedline pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FeedlineContact v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFeedlineContact, type FeedlineContact, type FeedlineContactOptions } from './feedline-contact';

const props = defineProps<Partial<FeedlineContactOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FeedlineContact | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFeedlineContact(host.value!, options as FeedlineContactOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
