<!-- Negative Contact · Motionmart · Negative pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <NegativeContact v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createNegativeContact, type NegativeContact, type NegativeContactOptions } from './negative-contact';

const props = defineProps<Partial<NegativeContactOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: NegativeContact | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createNegativeContact(host.value!, options as NegativeContactOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
