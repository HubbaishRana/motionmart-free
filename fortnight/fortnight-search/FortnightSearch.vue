<!-- Fortnight Search · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FortnightSearch v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFortnightSearch, type FortnightSearch, type FortnightSearchOptions } from './fortnight-search';

const props = defineProps<Partial<FortnightSearchOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FortnightSearch | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFortnightSearch(host.value!, options as FortnightSearchOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
