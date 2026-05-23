---
sidebar_position: 7
title: get_product_list
description: 获取可购买的商用 SSL 证书产品列表及价格
---

# get_product_list

获取当前可购买的商用 SSL 证书产品，包含价格和折扣信息。

- **路由**：`POST /ssl`
- **action**：`get_product_list`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| data | Array\<Object\> | 产品列表，每项含 `pid`(产品ID)、`title`(名称)、`code`、`price`(价格)、`discount`(折扣)、`max_years` |

## 示例

```json
{"data": [{"pid": 8008, "title": "PositiveSSL 通配符SSL证书", "price": 1089, "discount": 1, "max_years": 5}]}
```
