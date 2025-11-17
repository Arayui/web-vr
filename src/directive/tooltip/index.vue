<script setup lang="ts">
import { ref, reactive, getCurrentInstance, computed, nextTick, watchEffect } from 'vue';

const self = getCurrentInstance()?.proxy;
const { innerWidth, innerHeight } = window;
const position = reactive({ x: innerWidth >> 1, y: innerHeight });
const tipText = ref('init');
const visible = ref(false);

let lastEl: HTMLElement | null = null;

watchEffect(() => {
  if (!visible.value) {
    lastEl = null;
  }
})

const show = async (el: HTMLElement, text: string) => {
  if (lastEl === el) return;
  tipText.value = text;
  await nextTick();

  const { x: elX, y: elY, width: elW, height: elH } = el.getBoundingClientRect();
  const { width: selfW, height: selfH } = self!.$el.getBoundingClientRect();

  let x = Math.floor(elX + elW / 2 - selfW / 2);
  let y = elY - selfH - 8;
  if (x < 0) x = 0;
  if (x > innerWidth - selfW) x = Math.floor(innerWidth - selfW);
  if (y < 0) y = elY + elH + 8;

  position.x = x;
  position.y = y;
  lastEl = el;
  visible.value = true;
}

const transform = computed(() => {
  const { x, y } = position;
  return `transform: translate3d(${x}px, ${y}px, 0);`;
});

const opacity = computed(() => {
  const visibility = visible.value ? 'visible' : 'hidden';
  return `opacity: ${visible.value ? 1 : 0};visibility: ${visibility};`;
})

defineExpose({ show, visible });
</script>

<template>
  <div class="aui-tooltip" :style="[transform, opacity]">
    <span>{{ tipText }}</span>
  </div>
</template>

<style lang="less">
.aui-tooltip {
  width: max-content;
  height: fit-content;
  padding: 4px 8px;
  position: fixed;
  left: 0;
  top: 0;
  color: white;
  font-size: 14px;
  border: 1px solid currentColor;
  border-radius: 4px;
  white-space: nowrap;
  background-color: rgba(0, 0, 0, 0.8);
  transition: all 0.1s ease-in-out;
  z-index: 999;
  visibility: hidden;
  user-select: none;
  pointer-events: none;
}
</style>