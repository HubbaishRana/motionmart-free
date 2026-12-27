<!-- Emoji Picker · Motionmart · Stanza pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <EmojiPicker v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEmojiPicker, type EmojiPicker, type EmojiPickerOptions } from './emoji-picker';

const props = defineProps<Partial<EmojiPickerOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EmojiPicker | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEmojiPicker(host.value!, options as EmojiPickerOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
