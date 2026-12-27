<!-- Pearl Rating · Motionmart · Boba pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <PearlRating v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPearlRating, type PearlRating, type PearlRatingOptions } from './pearl-rating';

const props = defineProps<Partial<PearlRatingOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PearlRating | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPearlRating(host.value!, options as PearlRatingOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
