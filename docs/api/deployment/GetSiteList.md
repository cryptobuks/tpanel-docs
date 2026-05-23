---
sidebar_position: 2
title: GetSiteList
description: 获取可用于部署的网站列表及支持的框架
---

# GetSiteList

获取面板中可用于一键部署的网站和框架列表。

- **路由**：`POST /deployment`
- **action**：`GetSiteList`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| list | Array\<Object\> | 框架/网站列表，每项含 `id`、`name`、`title`、`version` 等 |

## 示例

```json
{"list": [{"id": 11, "name": "ThinkPHP-5.0", "title": "ThinkPHP-5.0", "version": "5.0.24"}]}
```
