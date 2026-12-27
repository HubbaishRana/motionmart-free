<!-- Morrow Contact · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MorrowContact v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMorrowContact, type MorrowContact, type MorrowContactOptions } from './morrow-contact';

const props = defineProps<Partial<MorrowContactOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MorrowContact | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMorrowContact(host.value!, options as MorrowContactOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
