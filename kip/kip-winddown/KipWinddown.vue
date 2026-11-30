<!-- Kip Winddown · Motionmart · Kip pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <KipWinddown v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKipWinddown, type KipWinddown, type KipWinddownOptions } from './kip-winddown';

const props = defineProps<Partial<KipWinddownOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KipWinddown | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKipWinddown(host.value!, options as KipWinddownOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
