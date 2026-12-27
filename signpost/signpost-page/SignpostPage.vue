<!-- Signpost Page · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SignpostPage v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSignpostPage, type SignpostPage, type SignpostPageOptions } from './signpost-page';

const props = defineProps<Partial<SignpostPageOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SignpostPage | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSignpostPage(host.value!, options as SignpostPageOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
