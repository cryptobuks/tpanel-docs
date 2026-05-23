---
sidebar_position: 0
title: 消息推送
description: 宝塔面板消息推送 API — 告警推送配置
keywords: [宝塔面板, API, 消息推送, 告警通知, 钉钉, 飞书, BT Panel]
---

# 消息推送 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /push` | 已验证 3 个接口

管理面板消息推送规则：邮件、钉钉、飞书、微信、短信等渠道的告警配置和日志查询。

## 接口列表

- [get_modules_list](./get_modules_list.md) — 推送模块列表
- [get_push_list](./get_push_list.md) — 推送规则/日志
- [get_task_template](./get_task_template.md) — 推送任务模板
