import { Component, h, render } from "vue";
import Index from "./src/index.vue";

export default Index satisfies Component;

export function createPoint(config: PonitConfig) {
  const container = document.createElement('div');
  render(h(Index, { width: config.width, title: config.title }), container);
  return container;
}