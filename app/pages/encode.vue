<template lang="pug">
root-layout
  template(#sidebar)
    form
      u-form-field.mb-4(label="The Base64 for the image is:", name="image-url")
        div(:style="inputStyle")
          codemirror#image-url(
            v-model="url",
            :extensions="[EditorView.lineWrapping]",
            :style="inputStyle",
            disabled
          )
      .flex.flex-wrap.gap-2
        u-button(
          :icon="copied ? 'i-lucide-check' : 'i-lucide-clipboard-copy'",
          :label="copied ? 'Copied' : 'Copy to clipboard'",
          :disabled="btnDisabled || copied",
          @click="() => copy(url)"
        )
        u-button(
          icon="i-lucide-download",
          label="Download text",
          color="secondary",
          :disabled="btnDisabled",
          @click="download"
        )
        u-button(
          icon="i-lucide-rotate-ccw",
          label="Encode another",
          color="neutral",
          variant="outline",
          :disabled="btnDisabled",
          @click="url = ''"
        )
  template(#image)
    image-drop(v-model:url="url")
</template>

<script setup lang="ts">
import { Codemirror } from "vue-codemirror";
import { EditorView } from "codemirror";

useSeoMeta({
  title: "Encode Image to Base64",
  description: "Encode any image to Base 64 online",
  keywords: "image,base64,png,convert,string",
});

const url = ref("");

const { copy, copied } = useClipboard();

const btnDisabled = computed(() => url.value === "");

function download() {
  useDownload(new Blob([url.value]), "base64encoded.txt");
}

const inputStyle = useInputStyle();
</script>
