import { Component, h, render } from 'vue'
import PngToGif from './src/index.vue'

export default PngToGif satisfies Component

let id = 0;

export function useGif(props: PngToGifConfig): HTMLElement {
  const container = document.createElement('div');
  render(h(PngToGif, { ...props, id: id++ }), container);
  return container;
}
