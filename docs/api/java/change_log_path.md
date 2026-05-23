---
sidebar_position: 33
title: change_log_path
description: 修改 Java 项目的日志存储路径
---

# change_log_path

修改 Java 项目的日志文件存储路径。

- **路由**：`GET /mod/java/project/change_log_path/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| path | 是 | String | 新的日志目录路径（注意参数名是 `path`） |

## 示例

```json
{"status": true, "msg": "项目日志路径修改成功"}
```
