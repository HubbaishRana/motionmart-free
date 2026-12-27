<!-- Feedline Services · Motionmart · Feedline pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FeedlineServices v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFeedlineServices, type FeedlineServices, type FeedlineServicesOptions } from './feedline-services';

const props = defineProps<Partial<FeedlineServicesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FeedlineServices | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFeedlineServices(host.value!, options as FeedlineServicesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
