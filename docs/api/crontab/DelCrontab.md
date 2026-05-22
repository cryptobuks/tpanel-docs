---
sidebar_position: 3
title: DelCrontab
description: 删除计划任务
---

# DelCrontab

删除指定的计划任务。

- **路由**：`POST /crontab`
- **action**：`DelCrontab`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DelCrontab` |
| id | 是 | Integer | 任务 ID |

## 示例

```
POST /crontab HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=DelCrontab&id=6
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "删除成功"}
```
