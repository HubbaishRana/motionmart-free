<!-- Mode Toggle · Motionmart · Livery pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <ModeToggle v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createModeToggle, type ModeToggle, type ModeToggleOptions } from './mode-toggle';

const props = defineProps<Partial<ModeToggleOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: ModeToggle | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createModeToggle(host.value!, options as ModeToggleOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
