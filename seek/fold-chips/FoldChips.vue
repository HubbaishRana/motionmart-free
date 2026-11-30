<!-- Fold Chips · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <FoldChips v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFoldChips, type FoldChips, type FoldChipsOptions } from './fold-chips';

const props = defineProps<Partial<FoldChipsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FoldChips | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFoldChips(host.value!, options as FoldChipsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
