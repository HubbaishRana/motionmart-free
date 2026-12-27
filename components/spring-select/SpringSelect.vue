<!-- Spring Select · Motionmart · Unfurl pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SpringSelect v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSpringSelect, type SpringSelect, type SpringSelectOptions } from './spring-select';

const props = defineProps<Partial<SpringSelectOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SpringSelect | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSpringSelect(host.value!, options as SpringSelectOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
