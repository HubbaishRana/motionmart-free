<!-- Signpost Editor · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SignpostEditor v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSignpostEditor, type SignpostEditor, type SignpostEditorOptions } from './signpost-editor';

const props = defineProps<Partial<SignpostEditorOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SignpostEditor | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSignpostEditor(host.value!, options as SignpostEditorOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
