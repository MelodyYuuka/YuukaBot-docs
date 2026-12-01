---
description: 幽幽子的邀请入口、指令用法和常见问题，从这里开始吧～
next: /function/
pageInfo: false
icon: signs-post
---
<!-- markdownlint-disable MD045 -->
<!-- markdownlint-disable MD033 -->

# 开始

里吼阿，初次见面，请多指教！把幽幽子领回群里玩吧～

## 邀请

使用、邀请 Bot 进群视为同意遵守 [**使用须知**](/about/instructions.md)

### QQ 平台

- 第三方野生 Bot （容易死）：
  > 目前此类 bot 非必要不外放

- 官方 Bot （不容易死，默认需要 [**艾特**](/about/glossary.md#%E8%89%BE%E7%89%B9)）：

  **QQ 群可以参考 [免艾特开启流程](../FAQ/#qq-群怎么开启免艾特-全量消息) 开启免艾特，QQ 频道仍需艾特**。

  > 点击下方链接可以直接邀请进群

<VPCard
  title="幽幽子"
  desc="QQ群/私聊 邀请链接"
  logo="/images/avatar/yuyuko.webp"
  link="https://qun.qq.com/qunpro/robot/qunshare?robot_uin=3889001246"
  background="rgba(34, 192, 252, 0.25)"
/>

### QQ 频道

- 可前往 [**Dreamer云梦都** (QQ频道)](https://pd.qq.com/s/5iyaamyir) 获取最新情报

  > 点击下方链接可以直接邀请进频道

<VPCard
  title="幽幽子"
  desc="QQ频道 邀请链接"
  logo="/images/avatar/yuyuko.webp"
  link="https://qun.qq.com/qunpro/robot/share?robot_appid=102076836"
  background="rgba(255, 183, 197, 0.25)"
/>

### KOOK （开黑啦）

- 功能基本完整，可前往 [**Dreamer云梦都** (Kook频道)](https://kook.vip/4wZDH7) 围观开发进度
- 已经可以拉入自己的 KOOK 频道啦

<VPCard
  title="幽幽子"
  desc="KOOK（开黑啦）邀请链接"
  logo="/images/avatar/yuyuko.webp"
  link="https://www.kookapp.cn/app/oauth2/authorize?id=11923&permissions=1073741822&client_id=JO7YTQlqvDVwtHKL&redirect_uri=&scope=bot"
  background="rgba(116, 224, 26, 0.25)"
/>

## 使用

### 查看菜单与帮助

**QQ 官方群聊和频道**里，先输入 `@`，从列表中选中幽幽子，再发指令。只打出「@幽幽子」几个字是没用的哦。

已开免艾特的 QQ 群、QQ 第三方 Bot 和 KOOK 可以直接发：

```text:no-line-numbers
/帮助
```

收到菜单就可以开始玩啦。再试一句：

```text:no-line-numbers
/今日运势
```

看看今天的运势和宜忌吧～

两条消息分开发，需要艾特时每条都要艾特。`/菜单` 也能打开帮助菜单，`/帮助文档` 可以找到本站。

### 选一个喜欢的功能

| 想做什么 | 可以发送 | 详细说明 |
| --- | --- | --- |
| 和幽幽子打声招呼 | `/早安`（每天 6:00 起） | [早晚安](../function/daily/good_morning.md) |
| 看看今日运势 | `/今日运势` | [今日运势](../function/fortune/today_luck.md) |
| 和群友猜单词 | `/猜单词` | [Wordle 猜单词](../function/games/wordle.md) |
| 随机听一首东方原曲 | `/随机原曲`（QQ 官方 Bot） | [东方音乐](../function/touhou/touhou_music.md) |

更多玩法见[功能分类](../function/)。遇到 `[地区]`、`(页码)` 这类写法，可以看看[参数说明](../function/#指令参数怎么看)。

## 没有回应怎么办

| 遇到的情况 | 可以先这样检查 |
| --- | --- |
| `/帮助` 也没有回应 | 确认机器人已在当前群或频道；QQ 官方平台先从成员列表中艾特幽幽子，再发 `/帮助` |
| 艾特后能回应，不艾特就没反应 | QQ 群可由群主按[免艾特开启流程](../FAQ/#qq-群怎么开启免艾特-全量消息)授权；QQ 频道仍需艾特 |
| 菜单有回应，某个功能没有 | 查看该功能页的平台、权限和开放状态；群内功能可能被关闭，可请管理员检查[QQ 官方功能管理](../function/admin/plugin_manager_bot.md)或[第三方 Bot 群状态](../function/admin/group_manager.md) |
| 提示参数不对 | 对照功能页的完整示例，检查空格和参数；不要把参数括号或几条指令一起发出去 |

还没有解决的话，可以继续看[常见问题](../FAQ/)，或到[用户群](https://qm.qq.com/q/yStfCAz2r8)说明所用平台、发送的指令和遇到的情况。

## 完善文档

发现错字或想补充玩法，欢迎[帮忙完善文档](../about/contribute/)。

## 介绍

**YuukaBot** 是一个完全公益的高性能、跨平台功能型 Bot。

它的名字来源于 [东方Project](https://zh.moegirl.org.cn/%E4%B8%9C%E6%96%B9Project) 的 [风见幽香 (Kazami Yuuka)](https://zh.moegirl.org.cn/%E9%A3%8E%E8%A7%81%E5%B9%BD%E9%A6%99)

[![](https://github.com/MelodyYuuka/YuukaBot-docs/workflows/docs/badge.svg)](https://github.com/MelodyYuuka/YuukaBot-docs)
