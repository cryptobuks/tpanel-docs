---
sidebar_position: 5
title: set_cron_status
description: 启用或暂停计划任务
---

# set_cron_status

启用或暂停指定的计划任务。

- **路由**：`POST /crontab`
- **action**：`set_cron_status`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_cron_status` |
| id | 是 | Integer | 任务 ID |
| status | 是 | String | `1` = 启用，`0` = 暂停 |

## 示例

```
POST /crontab HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=set_cron_status&id=6&status=0
```

```json
{"status": true, "msg": "设置成功"}
```
