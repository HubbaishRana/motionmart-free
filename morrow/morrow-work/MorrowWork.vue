<!-- Morrow Work · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MorrowWork v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMorrowWork, type MorrowWork, type MorrowWorkOptions } from './morrow-work';

const props = defineProps<Partial<MorrowWorkOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MorrowWork | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMorrowWork(host.value!, options as MorrowWorkOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
