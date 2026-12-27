<!-- Morrow Services · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MorrowServices v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMorrowServices, type MorrowServices, type MorrowServicesOptions } from './morrow-services';

const props = defineProps<Partial<MorrowServicesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MorrowServices | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMorrowServices(host.value!, options as MorrowServicesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
