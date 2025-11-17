<script setup lang="ts">
import { useTemplateRef, onMounted, provide, ref } from 'vue';

import Loading from '@/components/Loading/index.vue';
import VRPlayerCtrl from '@/components/VRPlayerCtrl/index.vue';
import { initViewer, loadHotspotsConfig } from './core';
import service from '@/utils/http';

const playerEl = useTemplateRef('player');

defineOptions({ name: "VRPlayer" });

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  loaded: {
    type: Function,
    default: () => { }
  }
});

let player = ref();

provide('player', player);

onMounted(async () => {
  const res = await service.get(`./sphere.json`) as SphereConfig;
  const hotspots = await service.get(`./hotspot.json`) as Record<HotspotType, HotspotIcon>;
  loadHotspotsConfig(hotspots);
  const viewer = initViewer(playerEl.value!, res);
  player.value = viewer;
  if (props.loaded) {
    props.loaded(viewer);
  }
});

const getViewer = () => {
  return player.value;
}

defineExpose({ getViewer });
</script>

<template>
  <div ref="player" class="vr-player">
    <Loading />
  </div>
  <VRPlayerCtrl ref="ctrl" />
</template>

<style lang="less">
.vr-player {
  width: 100%;
  height: 100%;
  position: relative;


  &.loading {
    .psv-container {
      filter: brightness(0);
    }

    .anim-loading {
      display: flex;
    }
  }

  .anim-loading {
    display: none;
  }

  .psv-container {
    cursor: default !important;
    transition: filter .3s ease-in-out;
    filter: brightness(1);
  }

  .psv-loader {
    user-select: none;
    pointer-events: none;
  }
}
</style>