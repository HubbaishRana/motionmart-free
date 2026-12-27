<!-- Signpost Analytics · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SignpostAnalytics v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSignpostAnalytics, type SignpostAnalytics, type SignpostAnalyticsOptions } from './signpost-analytics';

const props = defineProps<Partial<SignpostAnalyticsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SignpostAnalytics | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSignpostAnalytics(host.value!, options as SignpostAnalyticsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
