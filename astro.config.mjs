// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), 'public');

// 干净 URL 路由：/math/xxx（无 .html）→ 内部映射到 /math/xxx.html
// 本地 dev 服务器用；生产环境由 public/_redirects 处理（Cloudflare Pages）
function cleanUrlPlugin() {
  return {
    name: 'clean-url-rewrite',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        try {
          const url = (req.url || '/').split('?')[0];
          if (!url.endsWith('.html') && !url.endsWith('/')) {
            const file = join(root, decodeURIComponent(url));
            if (existsSync(file + '.html')) {
              req.url = url + '.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            }
          }
        } catch (e) { /* 忽略非法 URL */ }
        next();
      });
    },
  };
}

export default defineConfig({
  // 输出纯静态站点，构建产物在 dist/，可直接部署到任意静态托管
  vite: {
    plugins: [cleanUrlPlugin()],
  },
});