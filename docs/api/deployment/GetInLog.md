---
sidebar_position: 4
title: GetInLog
description: 获取一键部署任务的执行日志
---

# GetInLog

获取一键部署任务的最新执行日志。

- **路由**：`POST /deployment`
- **action**：`GetInLog`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg | String | 日志内容（可能为空） |

## 示例

```json
{"status": true, "msg": ""}
```
