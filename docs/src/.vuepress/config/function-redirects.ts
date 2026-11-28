import type { PluginObject } from "vuepress/core";

// 静态跳转页负责直接访问；客户端路由负责 DocSearch 等站内导航。
// 两者都读取页面 redirectFrom，不单独维护第二份迁移映射。
export const functionRedirectRoutes: PluginObject = {
  name: "function-redirect-routes",
  async onPrepared(app) {
    const redirects: Record<string, string> = {};
    for (const page of app.pages) {
      const aliases = page.frontmatter.redirectFrom;
      for (const alias of Array.isArray(aliases) ? aliases : aliases ? [aliases] : []) {
        const oldPath = alias
          .replace(/\/(?:README\.md|index\.html)$/, "/")
          .replace(/\.(?:md|html)$/, "");
        redirects[oldPath] = page.path;
        redirects[oldPath.endsWith("/") ? `${oldPath}index.html` : `${oldPath}.html`] = page.path;
      }
    }
    await app.writeTemp("function-redirects.js", `export default ${JSON.stringify(redirects)};\n`);
  },
};
