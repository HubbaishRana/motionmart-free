<!-- Bowl Progress · Motionmart · Betta pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <BowlProgress v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createBowlProgress, type BowlProgress, type BowlProgressOptions } from './bowl-progress';

const props = defineProps<Partial<BowlProgressOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: BowlProgress | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createBowlProgress(host.value!, options as BowlProgressOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
