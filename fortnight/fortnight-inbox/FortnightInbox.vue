<!-- Fortnight Inbox · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightInbox v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightInbox, type FortnightInbox, type FortnightInboxOptions } from './fortnight-inbox';

const props = defineProps<Partial<FortnightInboxOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightInbox | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightInbox(host.value!, options as FortnightInboxOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
