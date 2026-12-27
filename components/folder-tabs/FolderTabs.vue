<!-- Folder Tabs · Motionmart · Folio pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FolderTabs v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFolderTabs, type FolderTabs, type FolderTabsOptions } from './folder-tabs';

const props = defineProps<Partial<FolderTabsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FolderTabs | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFolderTabs(host.value!, options as FolderTabsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
