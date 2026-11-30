<!-- Fortnight Settings · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightSettings v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightSettings, type FortnightSettings, type FortnightSettingsOptions } from './fortnight-settings';

const props = defineProps<Partial<FortnightSettingsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightSettings | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightSettings(host.value!, options as FortnightSettingsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
