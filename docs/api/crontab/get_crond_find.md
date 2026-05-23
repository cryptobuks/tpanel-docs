---
sidebar_position: 14
title: get_crond_find
description: 获取单个计划任务的详细配置
---

# get_crond_find

获取指定 ID 的计划任务的完整配置信息。

- **路由**：`POST /crontab`
- **action**：`get_crond_find`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_crond_find` |
| id | 是 | Integer | 计划任务 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| id | Integer | 任务 ID |
| name | String | 任务名称 |
| type | String | 执行周期类型 |
| status | Integer | `1` 启用 / `0` 禁用 |
| sBody | String | 执行命令/脚本 |

## 示例

### 请求

```
POST /crontab HTTP/1.1
action=get_crond_find&id=1
```

### 响应

```json
{"id": 1, "name": "续签Let's Encrypt证书", "type": "day", "status": 1, "where_hour": 10, "where_minute": 15}
```
