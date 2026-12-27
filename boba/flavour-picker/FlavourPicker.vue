<!-- Flavour Picker · Motionmart · Boba pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FlavourPicker v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFlavourPicker, type FlavourPicker, type FlavourPickerOptions } from './flavour-picker';

const props = defineProps<Partial<FlavourPickerOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FlavourPicker | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFlavourPicker(host.value!, options as FlavourPickerOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
