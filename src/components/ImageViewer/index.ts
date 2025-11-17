import { Component, h, render } from 'vue'
import ImageViewer from './src/index.vue'

export default ImageViewer satisfies Component

const container = document.createElement('div');
const instance = h(ImageViewer);
render(instance, container);
document.body.appendChild(container);

export function useImageViewer(urlList: string[], title?: string) {
  instance.component?.exposed?.setTitle(title ?? "");
  instance.component?.exposed?.showImage(urlList);
}
