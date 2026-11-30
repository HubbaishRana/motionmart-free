<!-- Kip Night · Motionmart · Kip pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <KipNight v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKipNight, type KipNight, type KipNightOptions } from './kip-night';

const props = defineProps<Partial<KipNightOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KipNight | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKipNight(host.value!, options as KipNightOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
