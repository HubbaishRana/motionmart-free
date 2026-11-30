<!-- Model Picker · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createModelPicker, type ModelPicker, type ModelOption } from './model-picker';

const props = defineProps<{ accent?: string; models: ModelOption[]; value?: string; label?: string }>();
const host = ref<HTMLElement>();
let api: ModelPicker | undefined;

onMounted(() => {
  const { accent: _accent, ...options } = props;
  api = createModelPicker(host.value!, options as never);
});
watch(() => props.value, (v) => v && api?.setValue(v));
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
