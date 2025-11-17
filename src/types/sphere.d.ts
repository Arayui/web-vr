// 基础类型定义
declare type ID = string | number;

// 坐标设置 基于射线投影
declare type Point = {
  yaw: number;
  pitch: number;
};

// 镜头缩放参数
declare type Zoom = {
  zoom?: number;
};

declare type RotateConfig = Point & Zoom;

// 热点相关类型
declare type HotspotType = 'scene' | 'text' | 'image' | 'video' | 'sound' | 'rotate-r' | 'rotate-l';

// 热点元素基础配置
declare type HotspotIcon = {
  url?: string;
  width?: number;
  height?: number;
  duration?: number;
  direction?: "H" | "V";
  frame?: number;
  transform?: string;
  alt?: string;
  title?: string;
};

// 热点数据类型
declare type SceneHotspotData = {
  sceneId: ID;
};

declare type TextHotspotData = {
  title?: string;
  content: string;
};

declare type ImageHotspotData = {
  title?: string;
  images: string[];
};

declare type MediaHotspotData = {
  mediaId: ID;
};

declare type RotateHotspotData = {
  rotation?: {
    from: RotateConfig;
    to: RotateConfig;
  };
};

// 条件热点数据类型
declare type HotspotData<T extends HotspotType> =
  T extends 'scene' ? SceneHotspotData :
  T extends 'text' ? TextHotspotData :
  T extends 'image' ? ImageHotspotData :
  T extends 'sound' | 'video' ? MediaHotspotData :
  T extends `rotate-${'l' | 'r'}` ? RotateHotspotData :
  never;

// 热点项类型
declare type HotspotItem<T extends HotspotType> = {
  id: string;
  title: string;
  type: T;
  icon: HotspotIcon;
  position: Point;
  data?: HotspotData<T>;
  visible?: boolean;
};

// 菜单项配置
declare type CategoryItem = {
  id: ID;
  name: string;
  image?: string;
  description?: string;
  children?: CategoryItem[];
};

// 媒体基础类型
declare type MediaItem = {
  name?: string;
  volume?: number;
  loop?: boolean;
  autoplay?: boolean;
  source: string;
};

// 音频元素配置
declare type SoundItem = MediaItem;

// 视频元素配置
declare type VideoItem = MediaItem & {
  position: Point[4];
};

// 场景元素配置
declare type SceneItem = {
  id: ID;
  name: string;
  basePath: string;
  tile?: boolean | number;
  width?: number;
  config?: RotateConfig;
  categoryId: string;
  hotspots?: HotspotItem<HotspotType>[];
};

// Sphere.json 结构定义
declare type SphereConfig = {
  name: string;
  description?: string;
  keywords?: string;
  categories: CategoryItem[];
  scenes: SceneItem[];
  sounds?: SoundItem[];
  videos?: VideoItem[];
};

// 获取热点数据的工具类型
declare type HotspotDataType<T extends HotspotType> = NonNullable<HotspotItem<T>['data']>;

// 获取热点数据
declare function getHotspotData<T extends HotspotType>(item: HotspotItem<HotspotType>): HotspotDataType<T>;
