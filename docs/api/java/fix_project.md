---
sidebar_position: 22
title: fix_project
description: 修复 Java 项目的配置
---

# fix_project

修复 Java 项目的配置文件，恢复默认设置。

- **路由**：`GET /mod/java/project/fix_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "Tomcat项目修复成功"}
```
