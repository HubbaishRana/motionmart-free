<!-- Mise Home · Motionmart · Mise pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MiseHome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMiseHome, type MiseHome, type MiseHomeOptions } from './mise-home';

const props = defineProps<Partial<MiseHomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MiseHome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMiseHome(host.value!, options as MiseHomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
