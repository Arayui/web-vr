<script setup lang="ts">
import { computed, nextTick, onMounted, provide, reactive, ref, useTemplateRef, watchEffect } from 'vue';
import TextMenuItem from '../TextMenuItem/index.vue';
import MenuImageItem from '../MenuImageItem/index.vue';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  maxLength: {
    type: Number,
    default: 8
  },
  active: {
    type: Number,
    default: -1
  }
});

const emits = defineEmits(['change']);
provide("maxLength", props.maxLength);

const menu = useTemplateRef('menu');
const height = ref('0');
const menuHeight = ref('0');
const showData = ref(props.data as any[]);
const activeIndex = ref(-1);
const isTextMode = ref(isText(props.data));
const indicatorPos = reactive({ x: document.body.clientWidth / 2, width: 0 });
const indicatorStyle = computed(() => `width: ${indicatorPos.width}px;transform: translate(${indicatorPos.x}px, 0);`);

function isText(data: any[]) {
  return data.every(item => !item.image);
}

function calcIndicatorPos() {
  if (!menu.value) return;
  const { x: selfX } = menu.value.getBoundingClientRect();
  if (activeIndex.value < 0) {
    indicatorPos.x = document.body.clientWidth / 2;
    indicatorPos.width = 0;
  } else {
    const { x, width } = menu.value.children[activeIndex.value].getBoundingClientRect();
    indicatorPos.x = x - selfX - 2;
    indicatorPos.width = width + 4 | 0;
  }
}

watchEffect(calcIndicatorPos);
watchEffect(() => {
  typeof props.active === 'number' && (activeIndex.value = props.active)
});

function changeActiveIndex(pos: number) {
  activeIndex.value = pos;
  emits('change', pos);
}

function normalizeAttr(item: any, pos: number) {
  return {
    text: item.name,
    active: pos === activeIndex.value,
    image: isTextMode.value ? undefined : item.image
  };
}

const visible = ref(false);
onMounted(async () => {
  visible.value = true;
  await nextTick();
  calcIndicatorPos();
});

watchEffect(async () => {
  menuHeight.value = height.value = menu.value?.getBoundingClientRect().height! + 'px';
  if (props.data !== showData.value) {
    isTextMode.value = isText(props.data);
    height.value = '0';
    setTimeout(async () => {
      showData.value = props.data;
      height.value = menuHeight.value;
      await nextTick();
      calcIndicatorPos();
    }, 120)
  }
});
</script>

<template>
  <div class="menu" :style="`--max-width: ${props.maxLength}em;height: ${menuHeight};`">
    <div :style="{ height }">
      <div ref="menu" class="menu-body">
        <template v-for="(item, i) in showData" :key="`${item}`">
          <component :is="isTextMode ? TextMenuItem : MenuImageItem" v-bind="normalizeAttr(item as any, i)"
            @click="changeActiveIndex(i)" />
        </template>
        <div v-if="isTextMode" class="indicator" :style="indicatorStyle"></div>
      </div>
    </div>
  </div>
</template>

<style lang="less">
.menu {
  overflow: hidden;
  transition: height .1s linear;
  display: flex;
  flex-flow: column;
  justify-content: flex-end;

  >div {
    height: 0;
    overflow: hidden;
    transition: height .1s linear;
  }

  &-body {
    padding-bottom: 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1em;
    position: relative;
    font-size: 14px;
    overflow: hidden;

    >.indicator {
      min-width: 0;
      height: 4px;
      position: absolute;
      left: 0;
      bottom: 0;
      background-color: rgba(50, 165, 255, 1);
      border-radius: 4px;
      transition: all .1s linear;
    }
  }
}
</style>