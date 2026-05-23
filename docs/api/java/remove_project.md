---
sidebar_position: 10
title: remove_project
description: 删除 Java 项目（不删除文件）
---

# remove_project

从面板管理中移除 Java 项目（不删除实际的 jar 或项目文件）。

- **路由**：`GET /mod/java/project/remove_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "删除项目成功"}
```
