<!-- Studio About · Motionmart · Studio pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <StudioAbout v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createStudioAbout, type StudioAbout, type StudioAboutOptions } from './studio-about';

const props = defineProps<Partial<StudioAboutOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: StudioAbout | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createStudioAbout(host.value!, options as StudioAboutOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
