<!-- Mention Input · Motionmart · Stanza pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MentionInput v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMentionInput, type MentionInput, type MentionInputOptions } from './mention-input';

const props = defineProps<Partial<MentionInputOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MentionInput | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMentionInput(host.value!, options as MentionInputOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
