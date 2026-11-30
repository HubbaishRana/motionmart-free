<!-- Ink Autocomplete · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <InkAutocomplete v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createInkAutocomplete, type InkAutocomplete, type InkAutocompleteOptions } from './ink-autocomplete';

const props = defineProps<Partial<InkAutocompleteOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: InkAutocomplete | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createInkAutocomplete(host.value!, options as InkAutocompleteOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
