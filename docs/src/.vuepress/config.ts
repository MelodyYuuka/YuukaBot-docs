import { defineUserConfig } from "vuepress";
import theme from "./theme.js";
import { functionRedirectRoutes } from "./config/function-redirects.js";
import { siteDescription } from "./site.js";
import { removeHtmlExtensionPlugin } from 'vuepress-plugin-remove-html-extension';
import { baiduAnalyticsPlugin } from '@vuepress/plugin-baidu-analytics';
import { getDirname, path } from 'vuepress/utils';

const __dirname = getDirname(import.meta.url);


export default defineUserConfig({
  base: '/',
  lang: 'zh-CN',
  host: '0.0.0.0',
  title: 'YuukaBot',
  description: siteDescription,
  head: [
    [
      'link', { rel: 'icon', href: '/images/logo.webp' }
    ],
  ],
  theme,
  plugins: [
    baiduAnalyticsPlugin({
      id: "7a0d3a4e8454cc167b63e7dc1de54488"
    }),
    removeHtmlExtensionPlugin(),
    functionRedirectRoutes,
    {
      name: "function-page-reading",
      extendsPage(page) {
        // 功能页优先显示用法，作者与贡献记录仍可在页尾查看。
        if (page.filePathRelative?.startsWith("function/")) {
          page.frontmatter.pageInfo ??= false;
        }
      },
    },
  ],
  clientConfigFile: path.resolve(__dirname, "./client.ts"),
});
