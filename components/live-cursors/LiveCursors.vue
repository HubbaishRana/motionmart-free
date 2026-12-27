<!-- Live Cursors · Motionmart · Presence pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <LiveCursors v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createLiveCursors, type LiveCursors, type LiveCursorsOptions } from './live-cursors';

const props = defineProps<Partial<LiveCursorsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: LiveCursors | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createLiveCursors(host.value!, options as LiveCursorsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
