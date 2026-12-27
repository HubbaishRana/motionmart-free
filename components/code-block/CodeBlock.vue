<!-- Code Block · Motionmart · Mono pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <CodeBlock v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createCodeBlock, type CodeBlock, type CodeBlockOptions } from './code-block';

const props = defineProps<Partial<CodeBlockOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: CodeBlock | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createCodeBlock(host.value!, options as CodeBlockOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
