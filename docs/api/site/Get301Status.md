---
sidebar_position: 17
title: Get301Status
description: 获取网站 301 重定向配置
---

# Get301Status

获取当前 301 重定向配置。

- **路由**：`POST /site`
- **action**：`Get301Status`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `Get301Status` |
| siteName | 是 | String | 网站域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| domain | String | 重定向域名 |
| src | String | 来源 |
| status | Boolean | 是否启用 |
| url | String | 目标 URL |

## 示例

```json
{"domain": "", "src": "", "status": true, "url": "http://testapi.bt.local$request_uri"}
```

## 相关接口

- [Set301Status](./Set301Status.md) — 设置 301 重定向
