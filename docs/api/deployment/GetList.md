---
sidebar_position: 1
title: GetList
description: 获取一键部署的软件包列表
---

# GetList

获取面板"一键部署"中所有可用的软件包列表（WordPress、ThinkPHP、可道云等）。

- **路由**：`POST /deployment`
- **action**：`GetList`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| list | Array\<Object\> | 软件包列表，每项含 `id`、`name`、`title`、`version`、`author`、`price` 等 |

## 示例

```json
{"list": [{"id": 11, "name": "kodbox", "title": "可道云KODBOX", "version": "v1.62", "author": "kodcloud", "price": 0}]}
```
