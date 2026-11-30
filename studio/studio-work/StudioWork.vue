<!-- Studio Work · Motionmart · Studio pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <StudioWork v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createStudioWork, type StudioWork, type StudioWorkOptions } from './studio-work';

const props = defineProps<Partial<StudioWorkOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: StudioWork | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createStudioWork(host.value!, options as StudioWorkOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
