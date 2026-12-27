<!-- Card Assemble · Motionmart · Scaffold pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <CardAssemble v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createCardAssemble, type CardAssemble, type CardAssembleOptions } from './card-assemble';

const props = defineProps<Partial<CardAssembleOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: CardAssemble | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createCardAssemble(host.value!, options as CardAssembleOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
