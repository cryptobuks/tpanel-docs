---
sidebar_position: 7
title: start_project
description: 启动 Java 项目
---

# start_project

启动已创建的 Java 项目。

- **路由**：`GET /mod/java/project/start_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "操作已执行"}
```

## 相关接口

- [stop_project](./stop_project.md) — 停止项目
- [restart_project](./restart_project.md) — 重启项目
