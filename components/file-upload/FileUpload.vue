<!-- File Upload · Motionmart · Airpost pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FileUpload v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFileUpload, type FileUpload, type FileUploadOptions } from './file-upload';

const props = defineProps<Partial<FileUploadOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FileUpload | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFileUpload(host.value!, options as FileUploadOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
