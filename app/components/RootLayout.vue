<template lang="pug">
.h-dvh.bg-muted
  .flex.h-full
    .text-center.h-full(class="w-1/2 lg:w-3/5")
      slot(name="image")
    .bg-default.border-l.border-default.h-full.overflow-y-auto.p-4(
      class="w-1/2 lg:w-2/5"
    )
      h2.text-3xl.font-extrabold.mb-4 Base64 viewer
      u-navigation-menu.mb-4(
        :items="items",
        :ui="{ linkLabel: 'whitespace-normal' }",
        highlight
      )
      slot(name="sidebar")
      the-credits
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const items: NavigationMenuItem[] = [
  { label: "View image", to: "/", exact: true },
  { label: "Encode image", to: "/encode" },
];
</script>
