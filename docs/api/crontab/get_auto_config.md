---
sidebar_position: 25
title: get_auto_config
description: 获取自动备份任务的配置
---

# get_auto_config

获取指定类型的自动备份计划任务配置。

- **路由**：`POST /crontab`
- **action**：`get_auto_config`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_auto_config` |
| name | 是 | String | 备份类型：`"site"` 网站 / `"mysql"` 数据库 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg | Object | 备份任务详情（`id`、`name`、`type`、`status` 等） |

## 示例

```json
{"status": true, "msg": {"id": 4, "name": "自动备份网站[所有]", "type": "day", "status": 1}}
```
