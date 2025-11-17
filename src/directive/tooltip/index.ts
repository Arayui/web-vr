import { App, createVNode, Plugin, type Ref, render } from "vue";
import Tooltip from './index.vue';

const dom = document.createElement("div");
const vnode = createVNode(Tooltip);
document.body.appendChild(dom);
render(vnode, dom);

const instance = vnode.component!;
const visible: Ref<boolean> = instance.exposed!.visible;
const show: (el: HTMLElement, text: string) => void = instance.exposed!.show;

const onMouseMove = (e: MouseEvent) => {
  const title = (e.target as HTMLElement).textContent || (e.target as HTMLElement).getAttribute("title") || "";
  if (!title) return;
  show(e.target as HTMLElement, title);
  e.stopPropagation();
};
const onMouseLeave = () => visible.value = false;

const tooltip: Plugin = {
  install(app: App) {
    app.directive("tooltip", {
      mounted(el: HTMLElement) {
        el.addEventListener("mousemove", onMouseMove);
        el.addEventListener("mouseleave", onMouseLeave);
      },
      updated(_: HTMLElement) { },
      unmounted(el: HTMLElement) {
        el.removeEventListener("mousemove", onMouseMove);
        el.removeEventListener("mouseleave", onMouseLeave);
      }
    });
  }
}

export default tooltip;