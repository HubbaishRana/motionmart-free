<!-- Split Flap · Motionmart · Kinetic Type pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SplitFlap v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSplitFlap, type SplitFlap, type SplitFlapOptions } from './split-flap';

const props = defineProps<Partial<SplitFlapOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SplitFlap | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSplitFlap(host.value!, options as SplitFlapOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
