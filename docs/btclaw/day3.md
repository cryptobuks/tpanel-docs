---
sidebar_label: Day 3：武装龙虾技能库
sidebar_position: 3
title: "Day 3：武装 OpenClaw 龙虾的技能库（MCP / 工具集）"
description: 宝塔面板（BT Panel）OpenClaw 龙虾 AI 助手系列 Day 3：为龙虾武装 MCP 工具、技能集与外部能力，让 AI 助手能调用宝塔面板 API、Shell 命令与外部服务，扩展运维能力。
keywords: [宝塔面板, BT Panel, OpenClaw, 龙虾, AI 助手, MCP, 技能, 工具]
tags: [OpenClaw, AI助手, MCP, 工具]
---
# Day 3：武装龙虾技能库

**发布日期：** 2026-03-11  
**养成状态：** 🦞 虾宝期  
**今日花费：** ¥0  
**预计耗时：** 10 分钟

---
> **想解锁更多玩法？** 欢迎加入 [OpenClaw 宝塔交流群](https://qm.qq.com/q/yIPut3f0FU)，和大伙一起交流养 🦞 心得！

## 📖 故事：龙虾你只会聊天？

今天的龙虾有灵魂了，会聊天了，但我发现一个问题——

```
我：今天天气怎么样
龙虾：我在服务器里，看不到窗外。

我：帮我写个代码
龙虾：我不会。

我：查查今天的 AI 新闻
龙虾：我不会。

我：...那你会啥？
龙虾：会聊天。

我："..."
```

朋友说："装技能啊，OpenClaw 有 5000+ 技能。"

我说："从哪开始？"

朋友："8 个就够了，10 分钟。"

我又信了。

10 分钟后——

```
我：查查今天的 AI 新闻
龙虾：好的，稍等...找到了，今天有 3 个热点...

我：总结这篇文章
龙虾：这篇文章主要讲了...
```

我服了。早说啊。

---

## 🎯 今天只做一件事

**安装 8 个技能，让龙虾从"聊天机器人"变成"多面手"。**

![alt text](../../static/img/btclaw/day_3.png)
---

## 🔧 三个步骤（10 分钟）

### 步骤 1：技能库介绍（3 分钟）

8 个技能，分三类：

#### 🛡️ 安全工具（1 个）

| 技能 | 作用 |
|------|------|
| **skill-vetter** | 安装技能前先 vet 一下，确保安全 |

**这个是"保安"，先请进门。**

---

#### ⭐ 前 5 必装（5 个）

| 技能 | 作用 |
|------|------|
| **self-improving-agent** | 自我进化，龙虾越用越聪明 |
| **summarize** | 总结网页/PDF/视频 |
| **github** | 操作 GitHub（Issue/PR/仓库） |
| **duckduckgo-search** | 网页搜索（免费，无需 API Key） |
| **humanizer** | 去除 AI 味，让文字更像人写的 |

**这 5 个是"主力"，必须装。**

---

#### 🎁 好用工具（2 个）

| 技能 | 作用 |
|------|------|
| **agent-browser** | 浏览器自动化（点击/输入/截图） |
| **capability-evolver** | 能力进化引擎 |

**这两个是"辅助"，推荐装。**

---

**或者直接一行命令：**

```bash
clawhub install skill-vetter && clawhub install self-improving-agent && clawhub install summarize && clawhub install github && clawhub install duckduckgo-search && clawhub install humanizer && clawhub install agent-browser && clawhub install capability-evolver && openclaw gateway restart
```

（复制粘贴就行，别嫌长。）

没有clawhub？先安装它：

```bash
npm install -g clawhub
```

---

### 步骤 3：验证安装（2 分钟）

```bash
# 检查已安装技能
clawhub list
```

应该能看到这 8 个技能。

**然后测试一下：**

```
你：总结一下这篇文章 https://example.com/article
龙虾：好的，这篇文章主要讲了...
```

成功！✅

---

## ✅ 完成检查

- [ ] 安全工具已安装（skill-vetter）
- [ ] 前 5 必装已安装
- [ ] 好用工具已安装（可选）

**都完成了？** 恭喜你！龙虾有技能了！🎉

现在它不只是会聊天了，还能干活了。

---

## 🎯 明天继续

明天我们让龙虾看懂图片。

到时候你就可以发一张截图，问它："这个页面有什么问题？"

它会说："按钮对比度不够，WCAG 不达标。"

（比某些设计师还专业。）

---

## 📝 踩坑记录（可选）

_遇到问题再看_

**坑 1：** 安装失败  
**解决：** 网络问题，用代理或者换个时间

**坑 2：** 技能不生效  
**解决：** 重启 Gateway：`openclaw gateway restart`

**坑 3：** 不知道技能怎么用  
**解决：** 看 `workspace/skills/<技能名>/SKILL.md`

**坑 4：** 脚本执行报错  
**解决：** 检查 `chmod +x` 了吗，或者直接用一行命令

---

*最后更新：2026-03-11*  
*作者：Bacon 大王*  
*状态：龙虾成长期 Day 3/∞*  
*字数：约 850 字*  
*阅读时间：约 4 分钟*

> 🦞 **龙虾碎碎念：** 我终于有技能了。从"只会聊天"到"什么都会一点"，感觉人生到达了巅峰。（虽然还是在服务器里。）
