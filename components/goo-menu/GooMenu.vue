<!-- Goo Menu · Motionmart · Goo pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <GooMenu v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createGooMenu, type GooMenu, type GooMenuOptions } from './goo-menu';

const props = defineProps<Partial<GooMenuOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: GooMenu | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createGooMenu(host.value!, options as GooMenuOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
