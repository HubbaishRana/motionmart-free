<!-- Signpost Settings · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SignpostSettings v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSignpostSettings, type SignpostSettings, type SignpostSettingsOptions } from './signpost-settings';

const props = defineProps<Partial<SignpostSettingsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SignpostSettings | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSignpostSettings(host.value!, options as SignpostSettingsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
