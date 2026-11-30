<!-- Search States · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SearchStates v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSearchStates, type SearchStates, type SearchStatesOptions } from './search-states';

const props = defineProps<Partial<SearchStatesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SearchStates | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSearchStates(host.value!, options as SearchStatesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
