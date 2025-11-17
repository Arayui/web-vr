import { ref, computed, Ref } from 'vue';

function useToggle(trueVal: any, falseVal: any, init: Ref<boolean> | boolean = false) {
  const state: Ref<boolean> = ref(init);
  let toggle = (val: any = undefined) => {
    if (typeof val === 'boolean') {
      state.value = val;
    } else {
      state.value = !state.value
    }
    return state.value
  }
  let res = computed(() => (state.value ? trueVal : falseVal));
  return { toggle, value: res };
}

function useFullScreen(option?: { el: HTMLElement | undefined }) {
  let dom: HTMLElement | undefined = undefined;
  if (option === undefined || option.el === undefined) {
    dom = document.body;
  } else {
    dom = option.el;
  }

  const isFullscreen = ref(!!document.fullscreenElement);
  const enter = async () => {
    if (document.fullscreenElement) return;
    await dom?.requestFullscreen();
    isFullscreen.value = true;
  }

  const exit = async () => {
    if (!document.fullscreenElement) return;
    await document.exitFullscreen();
    isFullscreen.value = false;
  }

  const toggle = () => {
    document.fullscreenElement ? exit() : enter();
  }

  return { enter, exit, toggle, isFullscreen }
}

export { useToggle, useFullScreen };