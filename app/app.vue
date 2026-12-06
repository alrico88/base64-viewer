<template lang="pug">
u-app
  nuxt-page
</template>

<script setup lang="ts">
const route = useRoute();
const site = useSiteConfig();

useHead({
  link: [{ rel: "canonical", href: () => new URL(route.path, site.url).href }],
});
</script>
