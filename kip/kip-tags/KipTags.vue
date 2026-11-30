<!-- Kip Tags · Motionmart · Kip pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <KipTags v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKipTags, type KipTags, type KipTagsOptions } from './kip-tags';

const props = defineProps<Partial<KipTagsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KipTags | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKipTags(host.value!, options as KipTagsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
