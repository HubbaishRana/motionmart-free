<!-- Slash Menu · Motionmart · Toolbelt pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SlashMenu v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSlashMenu, type SlashMenu, type SlashMenuOptions } from './slash-menu';

const props = defineProps<Partial<SlashMenuOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SlashMenu | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSlashMenu(host.value!, options as SlashMenuOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
