import { MarkerConfig } from "@photo-sphere-viewer/markers-plugin";
import { Ref, ref } from "vue";
import { useGif } from "../PngToGif";

export * from './events';

export const categories: Ref<CategoryItem[]> = ref([])
export const scenes: Array<SceneItem> = []
export const categoryMap: Record<string | number, CategoryItem> = {}
export const HotspotMap: Record<string, HotspotIcon> = {};

export function loadHotspotsConfig(config: any) {
  for (const key in config) {
    HotspotMap[key] = config[key] satisfies HotspotIcon;
  }
}

function walkCategories(items: CategoryItem[]) {
  // 清空历史
  Object.keys(categoryMap).forEach(key => delete categoryMap[key]);

  // bfs 遍历添加
  const stack: CategoryItem[] = [...items];
  while (stack.length) {
    const item = stack.shift()!;
    categoryMap[item.id] = item;
    stack.push(...(item.children || []));
  }
}

export function analysisData(data: SphereConfig) {
  categories.value = data.categories;
  walkCategories(data.categories);
  scenes.length = 0;
  scenes.push(...data.scenes);
}

export function getPanoCofig(scene: SceneItem) {
  if (scene.tile === true || scene.tile === 1) {
    if (scene.basePath.endsWith('/')) {
      scene.basePath = scene.basePath.substring(0, scene.basePath.length - 1);
    }
    return {
      width: scene.width!,
      rows: scene.width! >> 10,
      cols: scene.width! >> 9,
      baseUrl: `${scene.basePath}/thumb.jpg`,
      tileUrl: (col: number, row: number) => {
        return `${scene.basePath}/tile_${col}_${row}.jpg`;
      }
    }
  }

  const path = `${scene.basePath}/${scene.id}.jpg`;
  return {
    width: scene.width!,
    rows: 1,
    cols: 1,
    baseUrl: path,
    tileUrl: () => path
  };
}

export function convertToMarkers(data: HotspotItem<HotspotType>[]) {
  return data.map(item => {
    const res: MarkerConfig = {} as MarkerConfig;
    const { type, icon } = item;

    res.id = "marker-" + item.id;
    res.visible = item.visible ?? true;
    res.position = item.position;
    res.data = item;

    const normalConfig = HotspotMap[type] || {
      url: "./hotspot/guide.png",
      width: 48,
      height: 48,
      duration: 1000,
      frame: 24,
      direction: "V"
    };
    const src = icon?.url ?? normalConfig.url;
    const title = item.title ?? normalConfig.title;
    const config = { ...normalConfig, ...icon, src: src!, title };
    delete config["url"];

    res.element = useGif(config);
    return res;
  });
}
