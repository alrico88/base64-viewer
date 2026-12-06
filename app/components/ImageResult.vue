<template lang="pug">
img.shadow-lg.max-w-full.max-h-full.w-auto.h-auto(
  :src="url",
  alt="Resulting image"
)
</template>

<script setup lang="ts">
const props = defineProps<{
  url: string;
}>();
</script>
