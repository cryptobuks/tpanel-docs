---
sidebar_position: 29
title: logsOpen
description: 开启网站访问日志
---

# logsOpen

开启网站的访问日志记录。

- **路由**：`POST /site`
- **action**：`logsOpen`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `logsOpen` |
| id | 是 | Integer | 网站 ID |

```json
{"status": true, "msg": "操作成功"}
```
