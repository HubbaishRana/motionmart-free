<!-- Negative Commissions · Motionmart · Negative pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <NegativeCommissions v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createNegativeCommissions, type NegativeCommissions, type NegativeCommissionsOptions } from './negative-commissions';

const props = defineProps<Partial<NegativeCommissionsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: NegativeCommissions | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createNegativeCommissions(host.value!, options as NegativeCommissionsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
