---
sidebar_position: 5
title: get_order_list
description: 获取商用 SSL 证书的订单列表
---

# get_order_list

获取当前面板账号下所有商用 SSL 证书的订单列表。

**前置条件**：面板已绑定宝塔账号。

- **路由**：`POST /ssl`
- **action**：`get_order_list`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<Object\> | 订单列表，每项含 `oid`(订单ID)、`pid`(产品ID)、`status`、`domainName`、`title`(产品名称)、`endDate`、`endDay`(剩余天数) |

## 示例

```json
[{"oid": 800013349, "pid": 9009, "status": 1, "domainName": ["*.allinssl.com"], "title": "宝塔域名型通配符SSL证书", "endDay": 80}]
```

## 相关接口

- [get_order_find](./get_order_find.md) — 订单详情
- [get_product_list](./get_product_list.md) — 可购买产品
