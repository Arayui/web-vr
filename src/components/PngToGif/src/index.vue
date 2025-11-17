<script setup lang="ts">
import { computed, watchEffect, ref } from 'vue';

defineOptions({ name: "PngToGif" });

const props = defineProps({
  id: [String, Number],
  src: {
    type: String,
    required: true
  },
  direction: {
    type: String,
    default: "V",
    validator: (val: string) => ["V", "H"].includes(val.toUpperCase())
  },
  width: Number,
  height: Number,
  frame: {
    type: Number,
    defaualt: 24
  },
  duration: {
    type: Number,
    default: 1000
  },
  inflation: {
    type: Boolean,
    default: true
  },
  transform: String,
  title: String,
  alt: String
});

const image = ref({ width: 0, height: 0 })
let frameSize = ref(0);

watchEffect(() => {
  let img: HTMLImageElement = new Image();
  img.src = props.src;
  img.onload = () => {
    image.value.width = img.width;
    image.value.height = img.height;
    const isHorizontal = props.direction === "H";
    frameSize.value = props.width && props.height
      ? isHorizontal ? props.height : props.width
      : (isHorizontal ? img.width : img.height) / (props.frame! + 1);
  }
});

const uid = "aui-" + props.id;
const steps = computed(() => props.frame!);
const offsetNum = computed(() => -steps.value * frameSize.value);
const stylesheet = computed(() => {
  const isHorizontal = props.direction === "H";
  return `
    #${uid} {
      width: ${props.width ?? (isHorizontal ? frameSize.value : image.value.width)}px;
      height: ${props.height ?? (isHorizontal ? image.value.height : frameSize.value)}px;
      transform: ${props.transform || "none"};
    }
    #${uid} img {
      --x-offset: ${isHorizontal ? offsetNum.value : 0}px;
      --y-offset: ${isHorizontal ? 0 : offsetNum.value}px;
      ${isHorizontal ? "height" : "width"}: 100%;
      animation: png2gif ${props.duration / 1000}s steps(${steps.value}, end) ${props.inflation ? "infinite" : ""};
    }
  `
});
</script>

<template>
  <div class="aui-png-to-gif" :title="props.alt">
    <div v-if="props.title" class="title">{{ props.title }}</div>
    <div :id="uid" :style="{ transform: props.transform }">
      <component is="style" v-html="stylesheet" />
      <img :src="props.src" />
    </div>
  </div>
</template>

<style lang="less">
.aui-png-to-gif {
  position: relative;
  cursor: pointer;
  user-select: none;

  .title {
    width: max-content;
    padding: 4px 8px;
    position: absolute;
    top: 0;
    left: 50%;
    border-radius: 8px;
    color: white;
    line-height: 1.5;
    background: rgba(0, 0, 0, 0.5);
    transform: translate(-50%, -125%);
  }

  >[id*=aui-] {
    position: relative;
    overflow: hidden;
  }

  img {
    display: inline-block;
    pointer-events: none;
  }

  @keyframes png2gif {
    100% {
      transform: translate(var(--x-offset, 0), var(--y-offset, 0));
    }
  }
}
</style>