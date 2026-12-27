<!-- Vow Services · Motionmart · Vow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <VowServices v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createVowServices, type VowServices, type VowServicesOptions } from './vow-services';

const props = defineProps<Partial<VowServicesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: VowServices | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createVowServices(host.value!, options as VowServicesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
