<script setup lang="ts">
import { getCurrentInstance, Ref, ref, watchEffect, watch } from 'vue';
import MenuBar from '../MenuBar/index.vue';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  }
});

const seleted = ref<number[]>([]);
const activeIndex = ref<number[]>([]);
const levelData = ref<any[]>([]);

watchEffect(() => {
  if (props.data.length && levelData.value.length === 0) {
    activeIndex.value = [0];
    seleted.value = [0];
    levelData.value = [props.data];
  }
})

const emits = defineEmits(['change']);

function handleChange(level: number, index: number) {
  // 更新层级信息
  levelData.value.length = level + 1;
  activeIndex.value.length = level + 1;
  let current = levelData.value[level][index];
  if (current.children) {
    while (current.children) {
      levelData.value.push(current.children);
      current = current.children[0];
      activeIndex.value.push(current.children ? 0 : -1);
    }
  }

  // 同层选择, 且没有子层级
  if (activeIndex.value[level] !== index && activeIndex.value[level + 1] === undefined) {
    activeIndex.value[level] = index;
    seleted.value = [...activeIndex.value];
    emits('change', levelData.value.at(-1).at(index));
    return;
  }

  activeIndex.value[level] = index;

  // 前面层有重复
  const selectedKey = seleted.value.slice(0, level + 1).join('-');
  const activeKey = activeIndex.value.slice(0, level + 1).join('-');
  if (selectedKey === activeKey) {
    activeIndex.value = [...seleted.value];
    // 以当前层级为准
    levelData.value.length = seleted.value.length;
  }
}

const instance = getCurrentInstance();
const categoryId: Ref<string> = instance?.appContext.app.config.globalProperties['categoryId'];
watch(categoryId, (value) => {
  const levels = value.split('-').map(x => Number(x) - 1);
  let isSame = true;

  if (activeIndex.value.length !== levels.length) {
    for (let i = 0; i < levels.length; i++) {
      if (activeIndex.value[i] !== levels[i]) {
        isSame = false;
        break;
      }
    }
  } else {
    isSame = false;
  }

  if (!isSame) {
    activeIndex.value = [...levels];
    let cur = props.data as any;
    levelData.value.length = 0;
    for (let i = 0; i < levels.length; i++) {
      levelData.value.push(cur);
      cur = cur[levels[i]]?.children;
    }
  }
})
</script>

<template>
  <transition-group name="menu">
    <template v-for="(item, i) in levelData" :key="i">
      <MenuBar :data="item" :active="activeIndex[i]" @change="handleChange(i, $event)" />
    </template>
  </transition-group>
</template>

<style lang="less">
.menu-enter-active,
.menu-leave-active {
  transition: all .1s linear;
}

.menu-enter-to,
.menu-leave-from {
  transform: translateY(0);
}

.menu-enter-from,
.menu-leave-to {
  transform: translateY(100%);
}
</style>