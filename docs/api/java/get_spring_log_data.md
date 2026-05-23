---
sidebar_position: 36
title: get_spring_log_data
description: 读取 Spring Boot 项目的日志文件内容
---

# get_spring_log_data

读取 Spring Boot 项目的日志文件内容。

- **路由**：`GET /mod/java/project/get_spring_log_data/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| log_file | 是 | String | 日志文件名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg | String | 日志内容 |

## 示例

```json
{"status": true, "msg": "Hello Baota API!\nRunning...\n"}
```
