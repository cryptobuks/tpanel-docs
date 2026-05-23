---
sidebar_position: 17
title: set_rotate_log_status
description: 设置日志切割任务的开关状态
---

# set_rotate_log_status

开启或关闭日志自动切割任务。

- **路由**：`POST /crontab`
- **action**：`set_rotate_log_status`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_rotate_log_status` |
| status | 是 | String | `"1"` 开启 / `"0"` 关闭 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |

## 示例

```json
{"status": true, "msg": "设置成功"}
```
