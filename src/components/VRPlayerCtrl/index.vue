<script setup lang="ts">
import { inject, Ref } from 'vue';
import { Viewer } from '@photo-sphere-viewer/core';

import { useIcons } from '../Icon';
import { categories, changeScene, scenes } from '../VRPlayer/core';
import { useFullScreen, useToggle } from '@/hooks';
import Menu from './components/Menu/index.vue';

const player = inject('player') as Ref<Viewer>;

const visible = defineModel('visible', {
  type: Boolean,
  default: true
});

const { toggle, isFullscreen } = useFullScreen();

const icons = useIcons({
  close: "mdi-close",
  up: "mdi-chevron-up",
  fullscreen: "mdi-fullscreen",
  fullscreenExit: "mdi-fullscreen-exit"
});
// const { toggle: toggleMusic, value: musicIcon } = useToggle(icons.MusicOff, icons.Music);
const { value: fullscreenIcon } = useToggle(icons.FullscreenExit, icons.Fullscreen, isFullscreen);
const { toggle: toggleVisible, value: visibleIcon } = useToggle(icons.Close, icons.Up, visible);

function handleChange(category: CategoryItem) {
  const id = category.id;
  const scene = scenes.find(item => item.catetoryId === `${id}`);
  if (scene && player.value) {
    changeScene(scene);
  }
}
</script>

<template>
  <div class="vr-player-ctrl" :class="{ open: visible }">
    <div class="vr-player-toolbar">
      <div class="vr-player-toolbar-left"></div>
      <div class="vr-player-toolbar-center">
        <!-- <component :is="musicIcon" @click="toggleMusic" /> -->
        <component :is="fullscreenIcon" v-tooltip :title="isFullscreen ? '退出全屏' : '全屏'" @click="toggle" />
      </div>
      <div class="vr-player-toolbar-right">
        <component :is="visibleIcon" v-tooltip :title="visible ? '收起菜单' : '展开菜单'" @click="toggleVisible" />
      </div>
    </div>
    <div class="vr-player-drawer">
      <div class="vr-player-theme">
        <Menu :data="categories" @change="handleChange" />
      </div>
    </div>
  </div>
</template>

<style lang="less">
@import url('./index.less');
</style>