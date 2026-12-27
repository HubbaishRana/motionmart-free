<!-- Negative About · Motionmart · Negative pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <NegativeAbout v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createNegativeAbout, type NegativeAbout, type NegativeAboutOptions } from './negative-about';

const props = defineProps<Partial<NegativeAboutOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: NegativeAbout | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createNegativeAbout(host.value!, options as NegativeAboutOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
