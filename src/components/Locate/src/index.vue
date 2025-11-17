<script setup lang="ts">
import { computed } from 'vue';

defineOptions({
  name: "Pointer"
})

const props = defineProps({
  width: {
    type: [Number, String],
    default: 64
  },
  title: String,
  titleMaxWidth: {
    type: Number,
    default: 6
  }
});

const titleMaxWidth = computed(() => props.titleMaxWidth + "rem");
</script>

<template>
  <div class="aui-point">
    <div class="aui-point-title" :alt="title"></div>
    <!-- <img :src="Point" :width="width" /> -->
    <svg class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink" :width="width">
      <path d="M103.912 815.272a336.044 174.72 0 1 0 672.088 0 336.044 174.72 0 1 0-672.088 0Z" fill="#CEF2E0"></path>
      <path
        d="M861.052 331.296L460.912 131.224c-0.46-0.272-0.916-0.272-1.376-0.548-0.728-0.364-1.556-0.548-2.288-0.824-4.296-1.648-8.596-2.656-12.896-2.656-0.276 0-0.46 0.088-0.644 0.088a38.024 38.024 0 0 0-13.54 2.748c-2.008 0.824-3.564 2.376-5.396 3.568-2.196 1.372-4.664 2.56-6.496 4.392-1.188 1.188-1.92 2.836-2.924 4.208-1.832 2.468-3.936 4.664-5.124 7.592a36.948 36.948 0 0 0-3.02 14.544V762.08c0.18 0 0.364 0 0.548-0.084 1.552 19.032 17.196 34.304 36.592 34.304 19.392 0 35.04-15.272 36.592-34.304 0.184 0 0.364 0 0.552 0.084v-174.452l379.556-189.828c27.448-13.716 27.448-52.78 0.004-66.504z"
        fill="#2BAD72"></path>
      <path
        d="M520.556 708.756v53.42a39.6 39.6 0 0 1-2.1 12.72c-7.324 34.58-38.244 60.564-74.104 60.564s-66.688-25.892-74.1-60.564a39.492 39.492 0 0 1-2.104-12.72v-55.804c-64.86 15.916-110.328 52.788-110.328 95.696 0 57.444 81.512 104.1 182.144 104.1s182.14-46.564 182.14-104.1c-0.008-40.984-41.448-76.296-101.548-93.312z"
        fill="#2BAD72"></path>
    </svg>
  </div>
</template>

<style lang="less" scoped>
.aui-point {
  position: relative;
  cursor: pointer;

  &-title {
    width: max-content;
    padding: 6px 12px;
    display: block;
    position: absolute;
    left: 50%;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 8px;
    box-shadow: 0 0 8px 1px rgba(255, 255, 255, 0.8);
    overflow: hidden;
    transform: translate(-50%, calc(-100% - 1rem));

    &::after {
      content: attr(alt);
      display: block;
      max-width: v-bind(titleMaxWidth);
      text-align: center;
      text-align-last: center;
      color: white;
    }
  }
}
</style>