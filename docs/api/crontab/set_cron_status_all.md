---
sidebar_position: 19
title: set_cron_status_all
description: 批量设置计划任务的启停状态
---

# set_cron_status_all

批量操作计划任务：启动、停止、删除或立即执行。

- **路由**：`POST /crontab`
- **action**：`set_cron_status_all`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_cron_status_all` |
| type | 是 | String | 操作类型：`start` / `stop` / `del` / `exec` |
| id_list | 是 | String | JSON 数组，任务 ID 列表 `[1,2,3]` |

## 示例

```json
[{"续签Let's Encrypt证书": "停止设置失败", "status": false}]
```
