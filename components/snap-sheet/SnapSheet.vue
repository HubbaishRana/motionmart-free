<!-- Snap Sheet · Motionmart · Threshold pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SnapSheet v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSnapSheet, type SnapSheet, type SnapSheetOptions } from './snap-sheet';

const props = defineProps<Partial<SnapSheetOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SnapSheet | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSnapSheet(host.value!, options as SnapSheetOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
