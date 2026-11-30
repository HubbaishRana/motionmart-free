<!-- Prism Testimonials · Motionmart · Prism pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <PrismTestimonials v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPrismTestimonials, type PrismTestimonials, type PrismTestimonialsOptions } from './prism-testimonials';

const props = defineProps<Partial<PrismTestimonialsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PrismTestimonials | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPrismTestimonials(host.value!, options as PrismTestimonialsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
