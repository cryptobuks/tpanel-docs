---
sidebar_position: 12
title: GetSSLProduct
description: 获取 SSL 证书产品列表（含价格和折扣）
---

# GetSSLProduct

获取所有可购买的 SSL 证书产品的详细信息和价格。

- **路由**：`POST /ssl`
- **action**：`GetSSLProduct`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| msg | String | `获取成功!` |
| data | Array\<Object\> | 产品列表，含 `pid`、`name`、`type`、`price_12`(一年价)、`discount_12`(折扣) |

## 示例

```json
{"msg": "获取成功!", "data": [{"pid": 1, "name": "增强型 (EV) SSL证书专业版", "type": "Symantec", "price_12": 12650, "discount_12": 0.8}]}
```
