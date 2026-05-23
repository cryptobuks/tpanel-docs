---
sidebar_position: 35
title: multi_remove_project
description: 批量删除 Java 项目
---

# multi_remove_project

批量删除多个 Java 项目。需通过 POST body `data` 参数传递 JSON。

- **路由**：`POST /mod/java/project/multi_remove_project/stype`
- **方法**：POST

## 输入参数（POST body `data` JSON）

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_names | 是 | Array\<String\> | 要删除的项目名称列表 |

## 示例

```json
{"status": true, "msg": "删除项目成功", "data": ["myapp"]}
```
