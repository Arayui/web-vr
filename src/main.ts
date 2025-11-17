import { createApp, ref } from 'vue'
import { useElementPlus } from '@/plugins/elementPlus'
import 'uno.css'

import App from './App.vue'
import { tooltip } from '@/directive'

// 全局注册@iconify/vue图标库
import {
  IconifyIconOffline,
  IconifyIconOnline,
  FontIcon
} from "@/components/Icon";

import "@/components/Icon/src/offlineIcon";

const app = createApp(App);

const categoryId = ref('0');
app.config.globalProperties['categoryId'] = categoryId;

app.use(useElementPlus)
  .use(tooltip)
  .mount('#application');

app.component("IconifyIconOffline", IconifyIconOffline);
app.component("IconifyIconOnline", IconifyIconOnline);
app.component("FontIcon", FontIcon);

if (import.meta.env.DEV) {
  (window as any).log = true
}

export { categoryId }