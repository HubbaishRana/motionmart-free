<!-- Kanban Board · Motionmart · Docket pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <KanbanBoard v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createKanbanBoard, type KanbanBoard, type KanbanBoardOptions } from './kanban-board';

const props = defineProps<Partial<KanbanBoardOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: KanbanBoard | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createKanbanBoard(host.value!, options as KanbanBoardOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
