<!-- Kip You · Motionmart · Kip pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <KipYou v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKipYou, type KipYou, type KipYouOptions } from './kip-you';

const props = defineProps<Partial<KipYouOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KipYou | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKipYou(host.value!, options as KipYouOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
