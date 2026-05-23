---
sidebar_position: 28
title: set_restart_project
description: 设置项目的定时重启任务
---

# set_restart_project

为指定项目设置定时重启任务。

- **路由**：`POST /crontab`
- **action**：`set_restart_project`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_restart_project` |
| project_name | 是 | String | 项目名称 |
| model_name | 是 | String | 模型名称 |
| status | 是 | String | `"1"` 开启 / `"0"` 关闭 |

## 示例

```json
{"status": true, "msg": "设置成功"}
```
