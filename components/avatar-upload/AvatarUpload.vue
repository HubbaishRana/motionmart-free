<!-- Avatar Upload · Motionmart · Hoist pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <AvatarUpload v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createAvatarUpload, type AvatarUpload, type AvatarUploadOptions } from './avatar-upload';

const props = defineProps<Partial<AvatarUploadOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: AvatarUpload | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createAvatarUpload(host.value!, options as AvatarUploadOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
