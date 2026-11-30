<!-- Kip Readiness · Motionmart · Kip pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <KipReadiness v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKipReadiness, type KipReadiness, type KipReadinessOptions } from './kip-readiness';

const props = defineProps<Partial<KipReadinessOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KipReadiness | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKipReadiness(host.value!, options as KipReadinessOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
