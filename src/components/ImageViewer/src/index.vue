<script lang="ts" setup>
import { ElImageViewer, useZIndex } from 'element-plus'
import { computed, reactive, ref } from 'vue';

defineOptions({ name: "ImageViewer" });
const { nextZIndex } = useZIndex();

const visible = ref(false);
const title = ref('');
const zIndex = ref(0);

const config = reactive({
  urlList: [] as string[],
  initialIndex: 0,
  infinite: true,
  hideOnClickModal: false,
  teleported: false,
  closeOnPressEscape: false,
  minScale: 0.5,
  maxScale: 3,
  onClose: () => {
    visible.value = false;
  },
  onSwitch: (index: number) => {
    curIndex.value = index;
  }
})

const showImage = (urlList: string[], initialIndex = 0) => {
  config.urlList = urlList;
  config.initialIndex = initialIndex;
  curIndex.value = initialIndex;
  visible.value = true;
  zIndex.value = nextZIndex() + 1;
}

const setTitle = (value: string) => {
  title.value = value;
}

const curIndex = ref(0);
const dynamicTitle = computed(() => `${title.value} ( ${curIndex.value + 1} / ${config.urlList.length} ) `);

defineExpose({ showImage, setTitle });
</script>

<template>
  <div v-show="visible" class="image-viewer">
    <component v-if="visible" :is="ElImageViewer" v-bind="config" />
    <div class="image-viewer-title" :style="{ zIndex }">{{ dynamicTitle }}</div>
  </div>
</template>

<style lang="less">
.image-viewer {
  --el-text-color-regular: rgba(0, 0, 0, 0.75);
  --scale: 1.25;

  .el-image-viewer__close {
    transform: scale(var(--scale));
  }

  .el-image-viewer__prev,
  .el-image-viewer__next {
    transform: translateY(-50%) scale(var(--scale));
  }

  .el-image-viewer__actions {
    transform: translate(-50%, -100%) scale(var(--scale));
  }

  .el-image-viewer__btn {
    box-shadow: 0 0 0 2px white;
    transition: all 0.1s ease-in-out;

    &:hover {
      box-shadow: 0 0 8px 4px white;
    }
  }

  &-title {
    position: fixed;
    top: 62px;
    left: 50%;
    width: fit-content;
    height: auto;
    line-height: 2;
    text-align: center;
    color: #fff;
    font-size: var(--el-font-size-large, 18px);
    white-space: pre-wrap;
    transform: translate(-50%, -50%);
    pointer-events: none;
    user-select: none;
  }
}
</style>