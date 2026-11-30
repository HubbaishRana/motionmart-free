<!-- Prism Faq · Motionmart · Prism pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <PrismFaq v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createPrismFaq, type PrismFaq, type PrismFaqOptions } from './prism-faq';

const props = defineProps<Partial<PrismFaqOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: PrismFaq | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createPrismFaq(host.value!, options as PrismFaqOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
