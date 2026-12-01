<!-- markdownlint-disable MD041 -->
<p align='center'>
    <a herf=''>
        <img src='./docs/src/.vuepress/public/images/logo.webp' width='250px' height='250px' alt='YuukaBot'>
    </a>
</p>

<div align="center">

# YuukaBot 帮助文档

<!-- prettier-ignore-start -->
<!-- markdownlint-disable-next-line MD036 -->
**高性能の跨平台Bot**
<!-- prettier-ignore-end -->

![docs](https://github.com/MelodyYuuka/YuukaBot-docs/workflows/docs/badge.svg)
<br/>
[![QQ群](https://img.shields.io/badge/QQ%E7%BE%A4-928161128-orange?style=flat-square)](https://qm.qq.com/q/yStfCAz2r8)
[![QQ频道](https://img.shields.io/badge/QQ%E9%A2%91%E9%81%93-Dreamer云梦都-5492ff?style=flat-square)](https://pd.qq.com/s/5iyaamyir)
[![KOOK](https://img.shields.io/badge/KOOK-Dreamer云梦都-007ec6?style=flat-square)](https://kook.vip/4wZDH7)

</div>

## 完善文档

本地预览与提交步骤见[参与完善文档](docs/src/about/contribute/README.md)。

如果对文档有更多补充或建议, 欢迎提 issue 或 Pull request

```shell
git clone https://github.com/MelodyYuuka/YuukaBot-docs
# 拉取源码

cd YuukaBot-docs/docs

pnpm install
# 安装依赖

pnpm docs:dev
# 开始写作
```

## 本地构建

在 `docs/` 目录运行 `pnpm docs:build` 构建网站。

## 功能分类与旧链接

功能按整篇文档归类。八类的名称、顺序和功能入口维护在 `docs/src/.vuepress/config/functions.ts`，侧栏和分类页共用该清单；跨分类入口也指向整篇文档，不拆分单条指令。

- 新增功能页后，将它加入相应分类的 `sections`。尚未开放的功能通过 `note` 标注状态。
- 已下线功能放在所属分类的 `archive/`，通过 `archived` 显示在分类页底部的折叠区，保留正文中的下线说明。
- 移动页面时，将旧网址加入新页面的 `redirectFrom`，并更新站内链接。旧别名直接指向最终页面，避免多次跳转。静态跳转页和站内路由都从该字段生成，搜索旧索引也能打开新页面。
- 重定向插件使用 `switchLocale: false` 显式启用；主题会把空配置 `redirect: {}` 视为关闭插件。`redirectFrom` 以实际页面路由为目标，兼容站点的无后缀网址。

完成分类或地址修改后，在 `docs/` 下运行 `pnpm docs:build --clean-temp --clean-cache`，再运行 `pnpm docs:check`。检查覆盖功能归属、站内链接、正文锚点、旧址跳转、canonical 和 sitemap；页面移动还需检查原有正文与指令示例是否完整。

## 反馈问题

欢迎在 [云梦都Q群](https://qm.qq.com/q/yStfCAz2r8) 或 [issue](https://github.com/MelodyYuuka/YuukaBot-docs/issues) 反馈问题

[![CC-BY-SA-4.0](https://i.creativecommons.org/l/by-sa/4.0/88x31.png)](http://creativecommons.org/licenses/by-sa/4.0/)  
YuukaBot-docs 采用 [知识共享 署名-相同方式共享 4.0 国际 许可协议](http://creativecommons.org/licenses/by-sa/4.0/)进行许可。

YuukaBot-docs is licensed under a [Creative Commons Attribution-ShareAlike 4.0 International License.](http://creativecommons.org/licenses/by-sa/4.0/)
