<template lang="pug">
u-separator.my-2
footer.pb-2.text-sm
  .flex.flex-col.gap-2
    .flex.gap-2.flex-wrap.justify-between
      div
        u-icon.align-middle.mr-1(name="i-lucide-user")
        | Made by
        |
        u-link.text-primary(:to="siteLink", target="_blank") Alberto Rico
      div
        u-icon.align-middle.mr-1(name="i-simple-icons-github")
        | Source code available on
        |
        u-link.text-primary(:to="repoLink", target="_blank") Github
    div
      u-icon.align-middle.mr-1(name="i-lucide-coffee")
      | Found it useful?
      |
      u-link.text-primary(:to="supportLink", target="_blank") Support me
</template>

<script setup lang="ts">
const siteLink = "https://alrico.es";

const repoLink = "https://github.com/alrico88/base64-viewer";

const supportLink = "https://www.buymeacoffee.com/albertorico";
</script>
