<!-- Halo Contact · Motionmart · Halo pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <HaloContact v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createHaloContact, type HaloContact, type HaloContactOptions } from './halo-contact';

const props = defineProps<Partial<HaloContactOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: HaloContact | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createHaloContact(host.value!, options as HaloContactOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
