<!-- Fortnight Lock · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightLock v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightLock, type FortnightLock, type FortnightLockOptions } from './fortnight-lock';

const props = defineProps<Partial<FortnightLockOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightLock | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightLock(host.value!, options as FortnightLockOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
