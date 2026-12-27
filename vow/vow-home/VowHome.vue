<!-- Vow Home · Motionmart · Vow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <VowHome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createVowHome, type VowHome, type VowHomeOptions } from './vow-home';

const props = defineProps<Partial<VowHomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: VowHome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createVowHome(host.value!, options as VowHomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
