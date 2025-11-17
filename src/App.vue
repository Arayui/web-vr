<script setup lang="ts">
import VRPlayer from '@/components/VRPlayer/index.vue';
import { ElMessageBox } from 'element-plus';
function showTip() {
  ElMessageBox({
    title: "观前提示",
    message: `
    <style>.onview-tip b { margin: 0 0.5em; } </style>
    <p>欢迎来到<b>厦门抗战记忆——纪念中国人民抗日战争暨世界反法西斯战争胜利80周年</b> 在线展厅</p>
    <p>观前提示:</p>
    <p style="margin-left: 2em">1. 按住<b>鼠标左键</b>并拖动可以调整视角方向；</p>
    <p style="margin-left: 2em">2. 使用<b>鼠标滚轮</b>可以对场景进行<b>缩放</b>；</p>
    <p style="margin-left: 2em">3. 点击右下方<b>箭头按钮</b>可以打开<b>场景切换</b>面板；</p>
    <p style="margin-left: 2em">4. 点击下方<b>四角按钮</b>可以切换<b>全屏</b>观看；</p>
    <p style="margin-left: 2em">5. 点击场景内热点按钮可以查看<b>文本内容、高清图片</b>；</p>
    <p></p>
    <p>点击 “我已知晓” 按钮开始观展~~</p>
    `,
    customClass: 'onview-tip',
    customStyle: { minWidth: "fit-content", fontSize: "18px" },
    dangerouslyUseHTMLString: true,
    confirmButtonText: "我已知晓",
    closeOnClickModal: false,
    closeOnPressEscape: false,
    showClose: false
  }).then(() => { window.sessionStorage.setItem('isShowTip', 'true'); }).catch(() => { });
}

if (window.sessionStorage.getItem('isShowTip') === null) {
  showTip();
}
</script>

<template>
  <div class="flex flex-col h-screen">
    <VRPlayer name="player" />
  </div>
</template>

<style lang="less">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.el-message-box__title {
  --el-messagebox-font-size: 20px;
  font-weight: bold;
}

.el-message-box__message>p {
  padding: 0 1em;
  user-select: none;

  p {
    margin-top: 0.5em;
    text-indent: 2em;
    line-height: 1.6;
    font-size: 1rem;
  }
}
</style>
