<!-- Command Palette · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <CommandPalette v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createCommandPalette, type CommandPalette, type CommandPaletteOptions } from './command-palette';

const props = defineProps<Partial<CommandPaletteOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: CommandPalette | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createCommandPalette(host.value!, options as CommandPaletteOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
