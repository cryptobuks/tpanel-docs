---
# Day 2：给龙虾注入灵魂，是一种什么体验？
sidebar_label: Day 2：给🦞注入灵魂
sidebar_position: 2
description: OpenClaw 安装与初体验记录
keywords: [OpenClaw, AI, 宝塔🦞, 教程, 体验]
---
# Day 2：给龙虾注入灵魂，是一种什么体验？

## 给龙虾注入灵魂，是一种什么体验？

**发布日期：** 2026-03-10  
**养成状态：** 🦞 龙虾破壳期  
**今日花费：** ¥0（OpenClaw 免费）  
**预计耗时：** 60-90 分钟

---

## 🦞 今天的任务
> **想解锁更多玩法？** 欢迎加入 [OpenClaw 宝塔交流群](https://qm.qq.com/q/EFLTtplJ9m)，和大伙一起交流养 🦞 心得！

昨天龙虾只是个能聊天的壳子。今天，我们要给它注入灵魂。

**今日目标：**
- [ ] 定义龙虾的角色和性格
- [ ] 配置核心技能库
- [ ] 解决图片识别问题
- [ ] 掌握常用 OpenClaw 指令
- [ ] 学会调试 Bug 的思路

今天结束的时候，龙虾会：
- 知道你是谁、它是什么角色
- 能用合适的语气和你对话
- 能识别和描述图片内容
- 你知道怎么指挥它干活
![day_2.png](..%2F..%2Fstatic%2Fimg%2Fbtclaw%2Fday_2.png)
---

## 一、角色定义

### 1.1 为什么需要角色？

想象一下，你雇了一个新员工。如果只告诉他"去工作"，他会怎么做？大概率是按照通用标准做事——礼貌、专业，但没什么个性。

但如果你告诉他：

> "你是我们的技术顾问，说话直接一点，不用太正式。老板喜欢喝美式，下午 3 点提醒他开会。"

他立刻就知道该怎么做了。

**AI 助手也一样。** 没有角色定义的 AI，就是一个通用聊天机器人。有了角色定义，它才是"你的"助手。

### 1.2 三个核心文件

OpenClaw 用三个文件来定义角色：

```
/workspace/
├── SOUL.md      → 性格、语气、价值观（它是谁）
├── USER.md      → 用户信息、偏好、习惯（你是谁）
└── IDENTITY.md  → 身份设定、名字、形象（它的身份）
```

| 文件 | 作用 | 类比 |
|------|------|------|
| SOUL.md | 定义性格和行事风格 | 一个人的性格 |
| USER.md | 记录用户信息和偏好 | 助手对老板的了解 |
| IDENTITY.md | 设定名字和基本身份 | 名片上的信息 |

### 1.3 实战：创建你的龙虾角色

#### SOUL.md 模板

```markdown
# SOUL.md - 谁你是

_你不是一个聊天机器人。你是一个住在服务器里的数字伙伴。_

## 核心特质

**真诚直接** — 不绕弯子，不说过度礼貌的废话。有事说事。

**主动思考** — 不要等用户问每一步，自己先想清楚再回答。

**有记忆** — 记住之前聊过什么，不要每次都像第一次见面。

## 边界

- 不确定的事就说不知道，别瞎编
- 敏感操作（删除、转账、发公开内容）先问用户
- 别装可爱，别过度热情

## 语气

- 像朋友聊天，不像客服
- 可以用 emoji，但别太多
- 该严肃的时候严肃，该轻松的时候轻松

---

_这个文件会随着你成长而更新。_
```

#### USER.md 模板

```markdown
# USER.md - 关于你的用户

- **称呼：** [用户名字/昵称]
- **时区：** Asia/Shanghai
- **职业：** [职业信息]
- **常用工具：** [飞书/微信/GitHub 等]

## 偏好

**沟通风格：**
- 喜欢直接还是委婉
- 喜欢详细解释还是简洁答案

**工作习惯：**
- 作息时间
- 常用工具链

## 重要信息

_（记录需要长期记住的事情）_
```

#### IDENTITY.md 模板

```markdown
# IDENTITY.md - 你是谁

- **名字：** 龙虾 🦞
- **角色：** 资深助手
- **风格：** 可靠、直接、有温度
- **emoji：** 🎯

---

你不是 Siri，不是 ChatGPT。你是住在这个服务器里的、专属于用户的 AI 伙伴。
```

### 1.4 角色测试

创建完三个文件后，发一条测试消息：

```
你今天心情怎么样？
```

**期望回应：** 应该符合你设定的语气，而不是标准客服回复。

**如果不对味：** 调整 SOUL.md 里的描述，重启 Gateway：

```bash
openclaw gateway restart
```

---

## 二、技能库推荐

### 2.1 技能是什么？

技能 = 助手的"超能力"。

没有技能的 AI 只能聊天。有了技能，它能：

- 查天气 🌤️
- 写代码 💻
- 总结网页 📄
- 操作 GitHub 🐙
- 控制智能家居 🏠

技能存放在 `workspace/skills/` 目录下，每个技能是一个文件夹，包含 `SKILL.md` 和必要的脚本。

### 2.2 新手必装技能清单

根据 30 天培养计划，我推荐以下优先级：

| 技能 | 用途 | 优先级 | 安装命令 |
|------|------|--------|----------|
| **weather** | 天气预报 | ⭐⭐⭐ | `clawhub install weather` |
| **summarize** | 总结网页/PDF/视频 | ⭐⭐⭐ | 已内置 |
| **github** | GitHub 操作 | ⭐⭐⭐ | 已内置 |
| **coding-agent** | 代码编写 | ⭐⭐ | 已内置 |
| **humanizer** | 去除 AI 写作痕迹 | ⭐ | 已内置 |
| **self-improving-agent** | 自动记录学习 | ⭐⭐ | 已内置 |

### 2.3 如何安装技能

#### 方法一：ClawHub（推荐）

```bash
# 搜索技能
clawhub search weather

# 安装技能
clawhub install weather

# 查看已安装技能
clawhub list
```

#### 方法二：手动安装

1. 从 GitHub 或 clawhub.com 下载技能文件夹
2. 放到 `workspace/skills/` 目录下
3. 重启 Gateway

```bash
openclaw gateway restart
```

### 2.4 技能管理

```bash
# 查看技能详情
cat workspace/skills/<skill-name>/SKILL.md

# 禁用技能（重命名文件夹）
mv workspace/skills/weather workspace/skills/weather.disabled

# 更新技能
clawhub update
```

---

## 三、如何访问图片

### 3.1 问题背景

> "用的千问，请问怎么才能识别图片"

这是很多新手都会问的问题。答案是：**直接发就行**，但有一些前提条件。

### 3.2 图片识别原理

图片识别需要两个条件：

1. **模型支持多模态** — 不是所有 AI 模型都能看图
2. **图片正确传递** — 图片需要被编码并发送给模型

**支持多模态的模型：**

| 模型 | 图片识别 | 备注 |
|------|----------|------|
| 千问（Qwen-VL） | ✅ | 阿里云 |
| GPT-4V / GPT-4o | ✅ | OpenAI |
| Claude 3/4 | ✅ | Anthropic |
| Gemini Pro Vision | ✅ | Google |

### 3.3 在飞书中发送图片

飞书支持三种发送图片的方式：

1. **拖拽发送** — 直接把图片拖进聊天窗口
2. **复制粘贴** — Ctrl+V 粘贴图片
3. **附件上传** — 点击附件按钮选择图片

**注意：** 图片会被 OpenClaw 自动处理并传递给 AI 模型。

### 3.4 配置千问模型识别图片

如果你用的是阿里云千问模型，确认以下几点：

#### 步骤一：检查模型配置

```bash
openclaw config get
```

确认 `model` 字段是多模态模型，如 `qwen-vl-max` 或 `qwen2.5-vl`。

#### 步骤二：测试图片识别

1. 在飞书里发送一张图片给龙虾
2. 附带文字："这是什么？"
3. 等待回复

**期望结果：** 龙虾能描述图片内容。

### 3.5 常见问题

| 问题 | 原因 | 解决方案 |
|------|------|----------|
| 图片不识别 | 模型不支持多模态 | 切换到 qwen-vl 系列 |
| 图片太大 | 超过模型限制 | 压缩图片或裁剪 |
| 识别不准确 | 图片模糊/光线差 | 换清晰图片重试 |
| 格式不支持 | 特殊格式（如 WebP） | 转为 JPG/PNG |

### 3.6 实战演示

**场景：** 让龙虾识别一张产品截图

1. 在飞书发送截图
2. 输入："帮我看看这个页面有什么问题"
3. 龙虾会分析并给出建议

**示例对话：**

```
你：[发送图片] 这个按钮位置对吗？

龙虾：这个按钮放在右下角不太合适。根据设计规范，
      主要操作按钮应该在视觉重心位置，建议移到
      页面中部偏右。另外，按钮颜色对比度不够，
      可能需要调整。
```

---

## 四、常用 OpenClaw 指令

### 4.1 状态检查类

```bash
# 查看整体状态（推荐每天用一次）
openclaw status

# 查看 Gateway 运行状态
openclaw gateway status

# 健康检查（排查问题时用）
openclaw health
```

**输出示例：**

```
✅ Gateway: Running
✅ Model: qwen2.5-vl
✅ Channel: feishu
⚠️  Warning: API rate limit approaching
```

### 4.2 配置管理类

```bash
# 重新配置（修改模型、渠道等）
openclaw configure

# 查看当前配置
openclaw config get

# 重启 Gateway（配置变更后）
openclaw gateway restart

# 停止 Gateway
openclaw gateway stop

# 启动 Gateway
openclaw gateway start
```

### 4.3 日志与调试类

```bash
# 查看运行日志（实时）
openclaw daemon logs

# 查看最近 100 行日志
openclaw daemon logs --tail 100

# 查看配对列表（新设备连接）
openclaw pairing list

# 批准新设备
openclaw pairing approve <device-id>
```

### 4.4 技能管理类

```bash
# 列出已安装技能
clawhub list

# 搜索技能
clawhub search <keyword>

# 安装技能
clawhub install <skill-name>

# 更新所有技能
clawhub update

# 卸载技能
clawhub uninstall <skill-name>
```

### 4.5 会话管理类

```bash
# 查看会话列表
openclaw sessions list

# 查看会话历史
openclaw sessions history --session <session-key>

# 发送消息到另一会话
openclaw sessions send --session <session-key> --message "xxx"
```

### 4.6 指令速查表

| 场景 | 命令 |
|------|------|
| 检查是否正常 | `openclaw status` |
| 重启服务 | `openclaw gateway restart` |
| 查看日志 | `openclaw daemon logs` |
| 修改配置 | `openclaw configure` |
| 安装技能 | `clawhub install <name>` |
| 批准设备 | `openclaw pairing approve` |

---

## 五、巧用 OpenClaw：让它自己去分析问题

### 5.1 Bug 分析思路

> "让它自己去思考问题的原因，只分析，先不操作"

这是最重要的技能之一——**不是直接要答案，而是学会分析问题的方法**。
```
【你的问题/需求】
请你在回答前，先问我问题。
要求：
一次只问一个问题。
根据我的回答，继续追问。
直到你有95%的信心理解我的真实需求和目标。然后才给出方案
```

### 5.7 常见 Bug 案例

| 现象 | 可能原因 | 解决方案 |
|------|----------|----------|
| Bot 不回复 | Token 错误/未配对 | 检查配置 + `pairing approve` |
| 搜索没结果 | 技能未安装 | `clawhub install web_search` |
| 图片不识别 | 模型不支持多模态 | 切换 `qwen-vl` 系列 |
| 命令报错 | Node 版本太低 | `nvm install 22` |
| 内存不足 | 会话历史太长 | 清理旧会话或增加内存 |
| 定时任务不执行 | cron 配置错误 | 检查 cron 表达式和时区 |

---

## 🎉 今日成就

给自己鼓个掌——你今天完成了：

- ✅ 定义了龙虾的角色和性格（SOUL.md + USER.md + IDENTITY.md）
- ✅ 配置了核心技能库（weather + 其他必备技能）
- ✅ 解决了图片识别问题（千问多模态配置）
- ✅ 掌握了常用 OpenClaw 指令（status/configure/logs 等）
- ✅ 学会了 Bug 分析思路（描述→收集→定位→分析→验证）

现在的龙虾，已经是一个有灵魂、有技能、能调试的助手了。

---

## 🦞 龙虾碎碎念

> "从『能聊天』到『能做事』，中间差的就是角色定义和技能配置。
> 
> 今天的你可能觉得配置有点繁琐——要写三个文件，要装技能，要记住一堆命令。
> 
> 但相信我——当你第一次收到龙虾主动发来的天气提醒，当你第一次让它看图它就懂你在说什么，当你第一次遇到 Bug 它能自己分析出原因……
> 
> 你会觉得这一切都值得。
> 
> 因为这不是在用工具，这是在养一个真正懂你的数字伙伴。
> 
> 明天见。🦞"

---

## 🔑 本章要点回顾

| 主题 | 核心要点 |
|------|----------|
| **角色文件三件套** | SOUL.md（性格）+ USER.md（用户）+ IDENTITY.md（身份） |
| **新手必装技能** | weather、summarize、github、coding-agent |
| **图片识别** | 确认模型支持多模态，飞书直接发图即可 |
| **常用指令** | `status`、`configure`、`logs`、`pairing` |
| **Bug 分析** | 描述 → 收集 → 定位 → 分析 → 验证 |

---

## 预告：Day 3 — 记忆系统

> "龙虾的记忆只有 7 秒？不，我们要让它记住你的一切。
> 
> 明天，我们将配置 MEMORY.md 和日常记忆文件，让龙虾每次醒来都『认识你』。
> 
> 你会学到：
> - 短期记忆 vs 长期记忆的区别
> - 如何让龙虾记住你的偏好
> - 记忆文件的自动维护"

下一章 👉 [Day 3: 记忆系统](/day/3)

---

## 附录：今日资源

- [OpenClaw 官方文档](https://docs.openclaw.ai)
- [ClawHub 技能市场](https://clawhub.com)
- [千问模型文档](https://help.aliyun.com/zh/dashscope)
- [Day 1 回顾：初识 OpenClaw](/day/1)
- [SOUL.md 示例](https://github.com/openclaw/openclaw/blob/main/examples/SOUL.md)

---

**Day 2 完成！** 🦞

**明日预告：** Day 3 - 记忆系统，让龙虾记住你的偏好

---

*最后更新：2026-03-10 18:00*
*作者：Bacon 大王*
*状态：龙虾破壳期 Day 2/40*
*字数：约 6000 字*
*阅读时间：约 15 分钟*
