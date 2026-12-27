<!-- Vow Enquire · Motionmart · Vow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <VowEnquire v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createVowEnquire, type VowEnquire, type VowEnquireOptions } from './vow-enquire';

const props = defineProps<Partial<VowEnquireOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: VowEnquire | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createVowEnquire(host.value!, options as VowEnquireOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
