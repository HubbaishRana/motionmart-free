<!-- Mise Room · Motionmart · Mise pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MiseRoom v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMiseRoom, type MiseRoom, type MiseRoomOptions } from './mise-room';

const props = defineProps<Partial<MiseRoomOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MiseRoom | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMiseRoom(host.value!, options as MiseRoomOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
