import iconifyIconOffline from "./src/iconifyIconOffline";
import iconifyIconOnline from "./src/iconifyIconOnline";
import fontIcon from "./src/iconfont";
import { useRenderIcon } from './src/hooks';
import { Component } from "vue";

/** 本地图标组件 */
const IconifyIconOffline = iconifyIconOffline;
/** 在线图标组件 */
const IconifyIconOnline = iconifyIconOnline;
/** `iconfont`组件 */
const FontIcon = fontIcon;

type Pascal<T extends string> = T extends `${infer L}${infer R}` ? `${Uppercase<L>}${R}` : T;

function useIcons<T extends Record<string, string>, K extends keyof T>(icons: T): Record<Pascal<K & string>, Component> {
  const ret: Record<string, Component> = {};
  Object.entries(icons).forEach(([key, value]) => {
    key = key[0].toUpperCase() + key.slice(1);
    ret[key] = useRenderIcon(value);
  })
  return ret;
}

export { IconifyIconOffline, IconifyIconOnline, FontIcon, useRenderIcon as useIcon, useIcons };
