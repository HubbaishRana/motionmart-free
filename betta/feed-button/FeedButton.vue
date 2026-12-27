<!-- Feed Button · Motionmart · Betta pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FeedButton v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFeedButton, type FeedButton, type FeedButtonOptions } from './feed-button';

const props = defineProps<Partial<FeedButtonOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FeedButton | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFeedButton(host.value!, options as FeedButtonOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
