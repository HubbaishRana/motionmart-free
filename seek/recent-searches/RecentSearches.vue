<!-- Recent Searches · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <RecentSearches v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createRecentSearches, type RecentSearches, type RecentSearchesOptions } from './recent-searches';

const props = defineProps<Partial<RecentSearchesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: RecentSearches | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createRecentSearches(host.value!, options as RecentSearchesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
