<!-- Facet Filters · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FacetFilters v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFacetFilters, type FacetFilters, type FacetFiltersOptions } from './facet-filters';

const props = defineProps<Partial<FacetFiltersOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FacetFilters | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFacetFilters(host.value!, options as FacetFiltersOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
