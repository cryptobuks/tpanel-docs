---
sidebar_position: 23
title: force_stop
description: 强制停止 Java 项目进程
---

# force_stop

强制终止 Java 项目的所有相关进程（kill -9）。

- **路由**：`GET /mod/java/project/force_stop/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "强制停止成功"}
```
