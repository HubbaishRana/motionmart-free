<!-- Agent Tasks · Motionmart · Muse pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <AgentTasks v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createAgentTasks, type AgentTasks, type AgentTasksOptions } from './agent-tasks';

const props = defineProps<Partial<AgentTasksOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: AgentTasks | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createAgentTasks(host.value!, options as AgentTasksOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
