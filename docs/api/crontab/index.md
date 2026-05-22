---
sidebar_position: 0
title: 计划任务
description: 宝塔面板计划任务 API — 定时任务创建、管理、日志查看
---

# 计划任务 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::


> 路由 `POST /crontab` | 已验证 5 个接口

管理服务器的定时任务（Shell 脚本、URL 请求、数据库备份、日志切割等）。

## 接口列表

- [GetCrontab](./GetCrontab.md) — 任务列表
- [AddCrontab](./AddCrontab.md) — 创建任务
- [DelCrontab](./DelCrontab.md) — 删除任务
- [modify_crond](./modify_crond.md) — 修改任务
- [set_cron_status](./set_cron_status.md) — 启用/暂停
