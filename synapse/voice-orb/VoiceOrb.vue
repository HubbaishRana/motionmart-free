<!-- Voice Orb · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createVoiceOrb, type VoiceOrb, type OrbState } from './voice-orb';

const props = defineProps<{ accent?: string; state?: OrbState; size?: number; label?: string }>();
const host = ref<HTMLElement>();
let api: VoiceOrb | undefined;

onMounted(() => {
  const { accent: _accent, ...options } = props;
  api = createVoiceOrb(host.value!, options as never);
});
watch(() => props.state, (s) => s && api?.setState(s));
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
