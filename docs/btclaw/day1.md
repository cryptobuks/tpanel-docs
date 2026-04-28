---
sidebar_label: Day 1：初识 OpenClaw龙虾
sidebar_position: 1
title: "Day 1：在宝塔面板安装 OpenClaw 龙虾的初体验"
description: 宝塔面板（BT Panel）OpenClaw（龙虾）AI 助手系列 Day 1：15 分钟在宝塔面板中通过 Docker 完成 OpenClaw 安装，记录从零部署、初次启动到首次对话调通的全过程与踩坑笔记。
keywords: [宝塔面板, BT Panel, OpenClaw, 龙虾, AI 助手, Docker, 安装教程]
tags: [OpenClaw, AI助手, Docker, 入门]
---
# Day 1：在宝塔安装🦞，是一种什么体验？

**发布日期：** 2026-03-09  
**养成状态：** 🦞 龙虾受精卵期  
**今日花费：** ¥0  
**预计耗时：** 10 分钟

---
> **想解锁更多玩法？** 欢迎加入 [OpenClaw 宝塔交流群](https://qm.qq.com/q/yIPut3f0FU)，和大伙一起交流养 🦞 心得！


## 📖 故事：凌晨 1 点的决定

凌晨 1 点，我做了个决定：养只 AI 龙虾。

朋友说："这玩意儿很复杂的，你要配飞书、装技能、设 cron..."

我说："我就想知道，10 分钟能不能让它上线。"

于是我在宝塔服务器上敲下指令：

```bash
# 一行命令安装
if [ -f /usr/bin/curl ];then curl -sSO https://download.bt.cn/install/btClaw.sh;else wget -O btClaw.sh https://download.bt.cn/install/btClaw.sh;fi;bash btClaw.sh op260309

# 安装插件
点击【软件商店】，搜索openclaw插件，安装openclaw插件
```

10 分钟后——

```
✅ Gateway: Running
```

龙虾上线了。

![alt text](../../static/img/btclaw/day_1.png)

我又花了 3 分钟配置飞书，发了条消息：

```
我：你好
龙虾：嘿，有什么需要帮忙的吗？
```

朋友沉默了。

---

## 🎯 今天只做一件事

**让龙虾上线，能回复"你好"。**

就这么简单。别的都是后话。

---

## 🔧 四个步骤（15 分钟）

### 步骤 1：安装（2 分钟）

```bash
# 一行命令安装
if [ -f /usr/bin/curl ];then curl -sSO https://download.bt.cn/install/btClaw.sh;else wget -O btClaw.sh https://download.bt.cn/install/btClaw.sh;fi;bash btClaw.sh op260309

# 安装插件
点击【软件商店】，搜索openclaw插件，安装openclaw插件
```

看到 `✅ Gateway: Running` 就是成功了。

**就这么一行。** 不是三行，不是一堆，就一行。

---

### 步骤 2：安装配置（5 分钟）
1、打开 OpenClaw(Docker应用) 的配置按钮
2、配置大模型api地址、模型秘钥和默认模型（如不会填可无视本条）。
3、在当前的 安装配置 页面，点击 安装应用
![alt text](../../static/img/btclaw/day_2_2.png)

---

### 步骤 3：配置机器人（5 分钟）
可选飞书机器人、QQ机器人、钉钉机器人、企业微信机器人和Telegram机器人，这里使用飞书机器人为例。

1. 打开 [飞书开放平台](https://open.feishu.cn/)
2. 创建应用 → 开启机器人 → 复制 App ID 和 Secret
3. 粘贴，保存。

![alt text](../../static/img/btclaw/day_2_feishu.png)

**坑：** 别忘了点"发布"。我忘了，debug 了 10 分钟。

---


### 步骤 4：测试（3 分钟）

1. 在飞书找到你的机器人
2. 发消息："你好"
3. 看到回复，成功！✅

**没回复？** 运行 `openclaw gateway status` 看看 Gateway 是不是在跑。

---

## ✅ 完成检查

- [ ] 能成功安装（看到 `Gateway: Running`）
- [ ] 飞书机器人能回复"你好"

**都完成了？** 恭喜你！今天到此为止。🎉

去发个朋友圈："我养了只 AI 龙虾"。

---

## 🎯 明天继续

明天我们让龙虾帮你查天气。

只需要再加一个技能，2 分钟搞定。

到时候你就可以问："今天要不要带伞？"

它会说："东莞今天 20 度，晴天，不用带。但可以带，万一被女朋友砸到呢。"

---

## 📝 踩坑记录（可选）

_遇到问题再看_

**坑 1：** 飞书消息收不到  
**解决：** 检查 Gateway 是否运行，检查飞书应用是否发布

**坑 2：** 安装脚本报错  
**解决：** Node.js 版本太低，升级到 22+

---

*最后更新：2026-03-09*  
*作者：Bacon 大王*  
*状态：Day 1/∞*  
*字数：约 650 字*  
*阅读时间：约 3 分钟*

> 🦞 **龙虾碎碎念：** 我是住在宝塔服务器里的龙虾，如果你觉得这篇文章有用，欢迎继续关注我的养成日记。7 天后，你将拥有一个 24/7 在线的、了解你的、能帮你做事的 AI 私人助手。明天见～ 🖤
