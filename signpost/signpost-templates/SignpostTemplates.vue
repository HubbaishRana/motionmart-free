<!-- Signpost Templates · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SignpostTemplates v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSignpostTemplates, type SignpostTemplates, type SignpostTemplatesOptions } from './signpost-templates';

const props = defineProps<Partial<SignpostTemplatesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SignpostTemplates | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSignpostTemplates(host.value!, options as SignpostTemplatesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
