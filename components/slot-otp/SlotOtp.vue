<!-- Slot Otp · Motionmart · Latch pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <SlotOtp v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSlotOtp, type SlotOtp, type SlotOtpOptions } from './slot-otp';

const props = defineProps<Partial<SlotOtpOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SlotOtp | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSlotOtp(host.value!, options as SlotOtpOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
