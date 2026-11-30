<!-- Studio Contact · Motionmart · Studio pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <StudioContact v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createStudioContact, type StudioContact, type StudioContactOptions } from './studio-contact';

const props = defineProps<Partial<StudioContactOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: StudioContact | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createStudioContact(host.value!, options as StudioContactOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
