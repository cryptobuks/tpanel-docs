---
sidebar_position: 33
title: get_log_path
description: 获取计划任务的日志存储路径
---

# get_log_path

获取指定计划任务的日志文件路径和大小。

- **路由**：`POST /crontab`
- **action**：`get_log_path`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_log_path` |
| id | 是 | Integer | 任务 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg.log_path | String | 日志文件路径，无日志时为 `无` |
| msg.size | String | 日志文件大小 |

## 示例

```json
{"status": true, "msg": {"log_path": "无", "size": "0B"}}
```
