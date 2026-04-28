---
sidebar_position: 39
title: OpenClaw 配置 QQ 与飞书机器人
description: 宝塔面板（BT Panel）OpenClaw（Clawdbot）插件更新后，如何在面板内一键配置 QQ 机器人与飞书机器人，实现群聊 AI 对话与运维提醒接入。
keywords: [宝塔面板, BT Panel, OpenClaw, Clawdbot, QQ 机器人, 飞书机器人, AI 助手]
tags: [OpenClaw, Clawdbot, QQ机器人, 飞书机器人, AI助手]
---

# OpenClaw 配置 QQ 和飞书机器人

这次，OpenClaw 插件迎来了一次重要更新。现在，你可以直接在插件中配置**飞书机器人**或 **QQ 机器人**，让 OpenClaw 真正走出 Web 界面，进入你日常使用的消息工具中。

无需额外部署服务，配置完成后即可开始对话。

![OpenClaw 更新封面](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-00.png)

:::warning 重要提示
由于官方更改包名，**不支持直接升级**，如需更新请卸载旧版插件，安装新版 OpenClaw 插件。已有数据会丢失，请您评估是否需要更新，新安装不受影响。
:::

---

## 配置 QQ 机器人

### 步骤 1：打开 QQ 开放平台，注册账号

打开 [QQ 开放平台-龙虾专用页面](https://q.qq.com/qqbot/openclaw/login.html)，注册账号，如已注册可直接登陆。

![QQ 开放平台](/img/openclaw-qq-feishu-bot/qq-open-platform.png)

### 步骤 2：按提示完成登录

按提示完成登录，首次可能需要注册

### 步骤 3：创建机器人

登录后点击**创建机器人**

![创建机器人](/img/openclaw-qq-feishu-bot/qq-create-bot.png)


### 步骤 4：获取 APPID 和 AppSecret

创建完成后页面会显示 APPID 和 AppSecret，点击**复制**。
![获取 APPID 和 AppSecret](/img/openclaw-qq-feishu-bot/qq-get-appid.png)

### 步骤 5：将信息填写到插件并启用

将获取到的信息填写到插件，并启用，启用后点击**保存配置**。
![填写插件信息](/img/openclaw-qq-feishu-bot/qq-fill-plugin.png)

### 步骤 6：等待安装插件

等待安装插件。

### 步骤 7：开始对话
机器人会被自动添加到你的 QQ 聊天列表，点击即可开始对话。
![QQ 聊天对话](/img/openclaw-qq-feishu-bot/qq-chat.png)


---

## 配置飞书机器人

![配置飞书机器人](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-17.png)

### 步骤 1：创建企业自建应用

打开 [飞书开放平台](https://open.feishu.cn/)，创建企业自建应用。

![创建自建应用](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-18.png)

### 步骤 2：填写基本信息

填写基本信息，点击**创建**。

![填写基本信息](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-19.png)

### 步骤 3：添加机器人能力

在**应用能力**中，选择**机器人**。

![选择机器人能力](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-20.png)

### 步骤 3-2：开通权限

在**权限管理**页面，允许以下权限（必须开通）：

![开通必要权限 1](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-21.png)

![开通必要权限 2](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-22.png)

![开通必要权限 3](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-23.png)

建议同步放通可选权限：

![开通可选权限 1](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-24.png)

:::tip
权限开通后需要**发布**生效。
:::

### 步骤 4：获取应用凭证

在**凭证与基础信息**页面，获取应用凭证（App ID 和 App Secret）。

![获取应用凭证](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-25.png)

### 步骤 5：将凭证填入插件

回到面板插件，将 App ID 和 App Secret 填写到插件页面，并点击**确定保存**。

![填写插件凭证](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-26.png)

### 步骤 6：保存配置并安装飞书插件

点击**保存配置**，安装飞书插件。

![安装飞书插件](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-27.png)

### 步骤 7：配置事件订阅

安装配置完成后，在**事件与回调配置**中，选择**事件配置**，订阅方式选择**长连接**，保存。

![配置事件订阅](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-28.png)

### 步骤 8：添加订阅事件

点击**添加事件**，添加以下订阅事件：

![添加订阅事件 1](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-29.png)

![添加订阅事件 2](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-30.png)

### 步骤 9：发布应用版本

开通后点击**创建版本**，完成发布。

![创建并发布版本](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-31.png)

### 步骤 10：打开飞书客户端对话

回到飞书客户端，打开应用即可对话。

![飞书客户端对话 1](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-32.png)

![飞书客户端对话 2](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-33.png)

### 步骤 11：添加到群聊

你可以在群聊中添加机器人，将其添加到群聊中。至此配置完成。

![添加到群聊](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-34.png)

:::danger 安全提示
请注意保管好你的开发信息，不要对外透露。本文中使用的凭据均已销毁。
:::

---

## 总结

OpenClaw 已经不再只是运行在服务器里的一个应用，而是可以真正走进 QQ 群聊或飞书对话窗口，参与日常交流的机器人。

无论是个人使用，还是小团队内部协作，你都可以根据自己的使用场景，选择合适的消息平台接入。后续我们也会持续完善更多对话能力和使用示例，让 OpenClaw 在真实沟通场景中，发挥更大的价值。如在配置过程中遇到问题，欢迎在交流群内反馈。

![结尾](/img/wechat-7UDrXQqyGoGxaQK4d5i4FQ/img-35.png)
