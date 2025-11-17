<script setup lang="ts">
import { computed, inject, ref } from 'vue';

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  active: Boolean
});

const maxLength = ref(inject('maxLength') as number || 5);
const useAnimation = computed(() => props.active && props.text.length > maxLength.value);
</script>

<template>
  <div v-tooltip="props.text" class="menu-item text">
    <div :class="{ 'trotting': useAnimation }" :style="{ '--duration': `${text.length * 0.5}s` }">
      {{ props.text }}
    </div>
  </div>
</template>

<style lang="less">
.menu-item.text {
  text-align: center;
  text-align-last: center;
  overflow: hidden;
  max-width: var(--max-width);
  cursor: pointer;

  >div {
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  & .trotting {
    width: fit-content;
    animation: trotting var(--duration) -1.5s linear infinite;
  }

  @keyframes trotting {
    0% {
      transform: translateX(var(--max-width, 99%));
    }

    100% {
      transform: translateX(-99%);
    }
  }
}
</style>