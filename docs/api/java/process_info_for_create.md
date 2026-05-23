---
sidebar_position: 5
title: process_info_for_create
description: 获取运行中 Java 进程的信息，用于导入已有项目
---

# process_info_for_create

通过 PID 获取正在运行的 Java 进程的详细信息（端口、启动命令、环境变量等），用于将已有 Java 应用导入面板管理。

- **路由**：`GET /mod/java/project/process_info_for_create/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| pid | 是 | Integer | Java 进程的 PID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| data | Object | 进程信息（`cmdline`、`ports`、`user`、`env` 等） |

## 示例

```json
{"status": true, "data": {"cmdline": ["java", "-jar", "app.jar"], "ports": [8080], "user": "root"}}
```
