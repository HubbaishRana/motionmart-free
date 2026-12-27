<!-- Morph Cursor · Motionmart · Caret pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MorphCursor v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMorphCursor, type MorphCursor, type MorphCursorOptions } from './morph-cursor';

const props = defineProps<Partial<MorphCursorOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MorphCursor | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMorphCursor(host.value!, options as MorphCursorOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
