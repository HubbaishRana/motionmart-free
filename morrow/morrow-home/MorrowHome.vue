<!-- Morrow Home · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MorrowHome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMorrowHome, type MorrowHome, type MorrowHomeOptions } from './morrow-home';

const props = defineProps<Partial<MorrowHomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MorrowHome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMorrowHome(host.value!, options as MorrowHomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
