<!-- Fortnight New · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightNew v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightNew, type FortnightNew, type FortnightNewOptions } from './fortnight-new';

const props = defineProps<Partial<FortnightNewOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightNew | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightNew(host.value!, options as FortnightNewOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
