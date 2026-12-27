<!-- Seal Poke Button · Motionmart · Boba pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SealPokeButton v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSealPokeButton, type SealPokeButton, type SealPokeButtonOptions } from './seal-poke-button';

const props = defineProps<Partial<SealPokeButtonOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SealPokeButton | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSealPokeButton(host.value!, options as SealPokeButtonOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
