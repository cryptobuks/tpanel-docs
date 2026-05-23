---
sidebar_position: 27
title: get_restart_project_config
description: 获取项目定时重启任务的配置
---

# get_restart_project_config

获取指定项目的定时重启任务配置。

- **路由**：`POST /crontab`
- **action**：`get_restart_project_config`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_restart_project_config` |
| project_name | 是 | String | 项目名称 |
| model_name | 是 | String | 模型名称（与 `project_name` 同时传） |

## 示例

```json
{"status": true, "msg": {"name": "[勿删]定时重启test项目test", "type": "day", "status": 1}}
```
