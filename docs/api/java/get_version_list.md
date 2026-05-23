---
sidebar_position: 28
title: get_version_list
description: 获取 Java 项目的版本备份列表
---

# get_version_list

获取指定 Java 项目的版本备份列表。

- **路由**：`GET /mod/java/project/get_version_list/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| sitename | 是 | String | 项目名称（注意参数名是 `sitename`） |

## 示例

```json
{"status": true, "msg": "ok", "data": []}
```
