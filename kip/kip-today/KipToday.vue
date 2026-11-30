<!-- Kip Today · Motionmart · Kip pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <KipToday v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKipToday, type KipToday, type KipTodayOptions } from './kip-today';

const props = defineProps<Partial<KipTodayOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KipToday | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKipToday(host.value!, options as KipTodayOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
