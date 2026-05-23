---
sidebar_position: 0
title: 计划任务
description: 宝塔面板计划任务 API — 创建、修改、删除和查询 Cron 定时任务
keywords: [宝塔面板, API, 计划任务, Cron, 定时任务, BT Panel]
---

# 计划任务 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /crontab` | 已验证 5 个接口

管理面板计划任务（Cron）：支持 Shell 脚本、URL 请求、数据库备份等多种任务类型的创建与管理。

## 接口列表

- [AddCrontab](./AddCrontab.md) — 创建计划任务
- [DelCrontab](./DelCrontab.md) — 删除计划任务
- [GetCrontab](./GetCrontab.md) — 获取计划任务列表
- [modify_crond](./modify_crond.md) — 修改计划任务
- [set_cron_status](./set_cron_status.md) — 启用/禁用计划任务
