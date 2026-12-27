<!-- Vow Journal · Motionmart · Vow pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <VowJournal v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createVowJournal, type VowJournal, type VowJournalOptions } from './vow-journal';

const props = defineProps<Partial<VowJournalOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: VowJournal | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createVowJournal(host.value!, options as VowJournalOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
