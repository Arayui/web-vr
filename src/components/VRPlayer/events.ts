import { utils, Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { EquirectangularTilesAdapter } from "@photo-sphere-viewer/equirectangular-tiles-adapter";
import { ElMessageBox } from "element-plus";

import '@photo-sphere-viewer/core/index.css';
import '@photo-sphere-viewer/markers-plugin/index.css';

import { scenes, getPanoCofig, convertToMarkers, analysisData } from "./core";
import { zhCN } from "./i18n";
import { useImageViewer } from "@/components/ImageViewer";
import { categoryId } from '@/main'



let viewer: Viewer;
let markersPlugin: MarkersPlugin;
const curPosition = { yaw: 0, pitch: 0, zoom: 0 };

export function initViewer(dom: HTMLElement, data: SphereConfig) {
  analysisData(data);

  const scene = data.scenes[0];
  const panorama = {
    width: 1920,
    rows: 1,
    cols: 1,
    baseUrl: scene.basePath + 'thumb.jpg',
    tileUrl: () => scene.basePath + 'thumb.jpg'
  }

  viewer = new Viewer({
    container: dom,
    touchmoveTwoFingers: true,
    lang: zhCN,
    adapter: EquirectangularTilesAdapter,
    panorama,
    navbar: false,
    plugins: [
      [MarkersPlugin, {}]
    ],
    loadingImg: './loading.svg'
  });

  initListener();

  return viewer;
}

function initListener() {
  viewer.addEventListener('ready', () => onViewerReady(viewer), { once: true });
  viewer.addEventListener('click', ({ data: { yaw, pitch } }) => {
    if ((window as any).log !== true) return;
    console.log(`click: \n"yaw": ${yaw}, \n"pitch": ${pitch}`)
  });

  viewer.addEventListener('position-updated', ({ position }) => {
    curPosition.yaw = position.yaw;
    curPosition.pitch = position.pitch;
    if ((window as any).log !== true) return;
    console.log(`position \n"yaw": ${position.yaw}, \n"pitch": ${position.pitch}`);
  });

  viewer.addEventListener('zoom-updated', ({ zoomLevel }) => {
    curPosition.zoom = zoomLevel;
    if ((window as any).log !== true) return;
    console.log(`"zoom": ${zoomLevel}`);
  });

  markersPlugin = viewer.getPlugin('markers') as MarkersPlugin;
  markersPlugin.addEventListener('select-marker', ({ marker }) => {
    const id = marker.id;
    const data = marker.data;
    onMarkerClick(id, data);
  });
}

function useRotate(from: RotateConfig, to: RotateConfig) {
  const animatedValues: Record<string, { start: number, end: number }> = {
    pitch: { start: from.pitch, end: to.pitch },
    yaw: { start: from.yaw, end: to.yaw },
  };

  if ('zoom' in from && 'zoom' in to) {
    animatedValues.zoom = { start: from.zoom!, end: to.zoom! };
  }

  viewer!.setOptions({ mousemove: false, mousewheel: false, });
  const duration = Math.max(Math.abs(to.pitch - from.pitch), Math.abs(to.yaw - from.yaw)) / Math.PI * 2000;
  new utils.Animation({
    properties: { ...animatedValues },
    duration,
    easing: 'inOutQuad',
    onTick: (properties) => {
      viewer!.rotate({ yaw: properties.yaw, pitch: properties.pitch });
      if ('zoom' in properties) viewer!.zoom(properties.zoom);
    },
  }).then(() => viewer!.setOptions({ mousemove: true, mousewheel: true, }));
}

function onViewerReady(viewer: Viewer) {
  const animatedValues = {
    pitch: { start: -Math.PI / 2, end: 0 },
    yaw: { start: Math.PI / 2, end: 0 },
    zoom: { start: 0, end: 5 },
    maxFov: { start: 135, end: 90 },
    fisheye: { start: 2, end: 0 },
  };

  new utils.Animation({
    properties: {
      ...animatedValues
    },
    duration: 3000,
    easing: 'inOutQuad',
    onTick: (properties) => {
      viewer!.setOptions({ fisheye: properties.fisheye, maxFov: properties.maxFov });
      viewer!.rotate({ yaw: properties.yaw, pitch: properties.pitch });
      viewer!.zoom(properties.zoom);
    },
  }).then(() => {
    viewer!.setOptions({ mousemove: true, mousewheel: true, });
    changeScene(scenes[0], false);
  });
}

export function changeScene(scene: SceneItem, useloading = true) {
  markersPlugin.getMarkers().forEach(marker => markersPlugin.removeMarker(marker.id));

  const { yaw = 0, pitch = 0, zoom = 5 } = scene.config || {};

  const pano = getPanoCofig(scene);
  useloading && viewer.parent.classList.add('loading');
  viewer.setPanorama(pano)
    .then(() => {
      viewer.rotate({ yaw, pitch });
      viewer.zoom(zoom);

      if (useloading) {
        setTimeout(() => viewer.parent.classList.remove('loading'), 300);
        categoryId.value = scene.categoryId
      }

      const markers = convertToMarkers(scene.hotspots || []);
      markersPlugin.setMarkers(markers);
    });
}

export function onMarkerClick(_: string, data: HotspotItem<HotspotType>) {
  if (data.type === 'scene') {
    const sceneId = getHotspotData<'scene'>(data).sceneId!;
    changeScene(scenes.find(item => item.id === sceneId)!);
    return;
  }
  if (data.type === 'image') {
    const { images, title } = getHotspotData<'image'>(data);
    useImageViewer(images!, title);
    return;
  }
  if (data.type === 'text') {
    const { title, content } = getHotspotData<'text'>(data);
    if (!content) return;
    ElMessageBox({
      title: title,
      dangerouslyUseHTMLString: true,
      message: content.split('\n').map(line => `<p>${line}</p>`).join(''),
      showCancelButton: false,
      showConfirmButton: false,
      appendTo: document.body,
      customStyle: { padding: "1em", minWidth: "max(640px, 35vw)" }
    }).then(() => { }).catch(() => { });
    return;
  }
  if (data.type.startsWith('rotate')) {
    const { from, to } = getHotspotData<'rotate-l' | 'rotate-r'>(data).rotation! || {};
    if (!to) {
      console.warn('rotation config error');
      return;
    }
    useRotate(from ?? curPosition, to);
  }
}