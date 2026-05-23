---
sidebar_position: 8
title: stop_project
description: 停止 Java 项目
---

# stop_project

停止正在运行的 Java 项目。

- **路由**：`GET /mod/java/project/stop_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "项目停止指令已执行"}
```
