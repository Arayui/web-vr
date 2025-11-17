// 这里存放本地图标，在 src/layout/index.vue 文件中加载，避免在首启动加载
import { addIcon } from "@iconify/vue/dist/offline";

// 本地菜单图标，后端在路由的 icon 中返回对应的图标字符串并且前端在此处使用 addIcon 添加即可渲染菜单图标
// @iconify-icons/ep
import Close from "@iconify-icons/mdi/close";
import Up from "@iconify-icons/mdi/chevron-up";
import Fullscreen from "@iconify-icons/mdi/fullscreen";
import FullscreenExit from "@iconify-icons/mdi/fullscreen-exit";

addIcon("mdi-close", Close);
addIcon("mdi-chevron-up", Up);
addIcon("mdi-fullscreen", Fullscreen);
addIcon("mdi-fullscreen-exit", FullscreenExit);
