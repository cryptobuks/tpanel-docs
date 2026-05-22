---
sidebar_position: 23
title: GetDefaultSite
description: 获取默认站点配置
---

# GetDefaultSite

获取面板默认站点配置，包括当前是否有默认站点、站点列表。

- **路由**：`POST /site`
- **action**：`GetDefaultSite`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetDefaultSite` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| sites | Array | 可用站点列表 |
| defaultSite | Boolean/String | 默认站点名，`false` 表示未设置 |

## 示例

```json
{"sites": [{"name": "testapi.bt.local"}], "defaultSite": false}
```
