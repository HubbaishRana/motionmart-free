<!-- Cookie Consent · Motionmart · Crumb pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <CookieConsent v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createCookieConsent, type CookieConsent, type CookieConsentOptions } from './cookie-consent';

const props = defineProps<Partial<CookieConsentOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: CookieConsent | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createCookieConsent(host.value!, options as CookieConsentOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
