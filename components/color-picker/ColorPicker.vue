<!-- Color Picker · Motionmart · Pigment pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <ColorPicker v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createColorPicker, type ColorPicker, type ColorPickerOptions } from './color-picker';

const props = defineProps<Partial<ColorPickerOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: ColorPicker | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createColorPicker(host.value!, options as ColorPickerOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
