<script setup lang="ts">
import { computed, provide } from 'vue';
import MenuTextItem from '../TextMenuItem/index.vue';

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  active: Boolean
});

provide("maxLength", 5);
const style = computed(() => {
  return {
    "background-image": `url(${props.image})`,
    "border-color": props.active ? "#32a5ff" : "",
  }
});
</script>

<template>
  <div class="menu-item image" :style="style">
    <div class="title">
      <MenuTextItem :text="props.text" :active="props.active" />
    </div>
  </div>
</template>

<style lang="less">
.menu-item.image {
  width: 6em;
  height: 6em;
  display: flex;
  flex-flow: column;
  justify-content: flex-end;
  border: 2px solid white;
  border-radius: 8px;
  background-repeat: no-repeat;
  background-size: cover;
  transition: border-color .1s linear;
  overflow: hidden;
  cursor: pointer;

  & .title {
    padding: 2px 6px;
    background-color: rgba(0, 0, 0, 0.7);
    color: white;
  }
}
</style>