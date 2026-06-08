import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  // 1. 如果你的网站准备部署在子目录下，可以配置 base。根目录就写 '/'
  base: '/',

  build: {
    // 2. 指定打包后的输出目录
    outDir: 'dist',

    // 3. 多页面核心配置
    rollupOptions: {
      input: {
        // 键名可以自定义，值必须指向真实的 HTML 文件路径
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'intro.html'),
        contact: resolve(__dirname, 'gallery.html'),
        chapters: resolve(__dirname, 'chapters.html'),
      }
    }
  }
});