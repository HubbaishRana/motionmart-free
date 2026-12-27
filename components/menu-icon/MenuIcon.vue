<!-- Menu Icon · Motionmart · Fidget pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <MenuIcon v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createMenuIcon, type MenuIcon, type MenuIconOptions } from './menu-icon';

const props = defineProps<Partial<MenuIconOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: MenuIcon | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createMenuIcon(host.value!, options as MenuIconOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
