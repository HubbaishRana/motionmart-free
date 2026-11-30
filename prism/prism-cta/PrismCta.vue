<!-- Prism Cta · Motionmart · Prism pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <PrismCta v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPrismCta, type PrismCta, type PrismCtaOptions } from './prism-cta';

const props = defineProps<Partial<PrismCtaOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PrismCta | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPrismCta(host.value!, options as PrismCtaOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
