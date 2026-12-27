<!-- Morrow Case · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MorrowCase v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMorrowCase, type MorrowCase, type MorrowCaseOptions } from './morrow-case';

const props = defineProps<Partial<MorrowCaseOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MorrowCase | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMorrowCase(host.value!, options as MorrowCaseOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
