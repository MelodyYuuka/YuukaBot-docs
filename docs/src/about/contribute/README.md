---
description: 如何修改、预览和提交 YuukaBot 文档。
pageInfo: false
---

# 参与完善文档

发现错字、指令不对，或想补上一个玩法，欢迎来帮忙～

## 修改一小段说明

点击页面底部的「在 GitHub 上编辑此页」，修改后提交 Pull request。不熟悉 Markdown 也没关系，可以先提 issue 告诉我们。

排版可参考[中文写作规范](./zh_style.md)、[Markdown 风格指南](./md_style.md)和[Markdown 语法指南](./md_grammar.md)。

## 本地预览

构建使用 Node.js 22 和 pnpm 10.27.0，本地建议保持一致。

:::center

<VPCard
  title="YuukaBot-docs"
  desc="YuukaBot 帮助文档仓库"
  logo="/images/logo.webp"
  link="https://github.com/MelodyYuuka/YuukaBot-docs"
  background="rgba(62, 175, 124, 0.15)"
/>

:::

反馈用 [issue](https://github.com/MelodyYuuka/YuukaBot-docs/issues)，修改用 [Pull request](https://github.com/MelodyYuuka/YuukaBot-docs/pulls)。

::: code-tabs#shell

@tab:active pnpm

```bash:no-line-numbers
git clone https://github.com/MelodyYuuka/YuukaBot-docs
# 拉取源码

cd YuukaBot-docs/docs

pnpm install
# 安装依赖

pnpm docs:dev
# 开始写作
```

@tab npm

```bash:no-line-numbers
git clone https://github.com/MelodyYuuka/YuukaBot-docs
# 拉取源码

cd YuukaBot-docs/docs

npm install
# 安装依赖

npm run docs:dev
# 开始写作
```

:::

:::tip
更多可见 [文档写作规范](./md_style.md)
:::

## 提交前检查

在 `docs/` 目录运行：

```bash:no-line-numbers
pnpm docs:build
pnpm docs:check
```

构建会生成静态页面，检查会核对功能收录、站内链接、锚点和旧地址跳转。涉及分类或页面移动时，请使用 `pnpm docs:build --clean-temp --clean-cache` 重新构建。

提交前打开页面看一遍，也检查手机布局。指令和规则记得与机器人实现核对。
