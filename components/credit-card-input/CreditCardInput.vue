<!-- Credit Card Input · Motionmart · Intake pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <CreditCardInput v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createCreditCardInput, type CreditCardInput, type CreditCardInputOptions } from './credit-card-input';

const props = defineProps<Partial<CreditCardInputOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: CreditCardInput | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createCreditCardInput(host.value!, options as CreditCardInputOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
