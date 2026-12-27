<!-- Mise Menu · Motionmart · Mise pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MiseMenu v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMiseMenu, type MiseMenu, type MiseMenuOptions } from './mise-menu';

const props = defineProps<Partial<MiseMenuOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MiseMenu | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMiseMenu(host.value!, options as MiseMenuOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
