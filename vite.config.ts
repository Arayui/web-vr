import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import unocss from 'unocss/vite'
import ElementPlus from 'unplugin-element-plus/vite'
import { vitePluginFakeServer } from "vite-plugin-fake-server";

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  plugins: [
    vue(),
    unocss(),
    ElementPlus({
      useSource: false,
      sourceMap: false
    }),
    vitePluginFakeServer({
      logger: false,
      include: "/mock",
      infixName: false,
      enableProd: false,
      enableDev: false
    }),
  ],
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  build: {
    assetsDir: "static",
    rollupOptions: {
      output: {
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: 'static/[ext]/[name]-[hash].[ext]',
        manualChunks(id) {
          if (id.includes('three')) return 'threejs';
          if (id.startsWith('@vue')) return 'vue';
          if (id.includes('element-plus')) return 'element';
          if (id.includes('node_modules')) return 'vender';
        }
      }
    }
  },
})
