---
sidebar_position: 6
title: get_order_find
description: 获取单个商用 SSL 证书订单的详细信息（含证书）
---

# get_order_find

获取指定订单的完整信息，包括签发的证书内容。

- **路由**：`POST /ssl`
- **action**：`get_order_find`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_order_find` |
| oid | 是 | Integer | 订单 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| oid | Integer | 订单 ID |
| pid | Integer | 产品 ID |
| status | Integer | 订单状态 |
| domainName | Array | 证书域名列表 |
| certificate | String | PEM 格式证书内容 |
| endDate | Integer | 到期时间戳 |

## 示例

```json
{"oid": 800013349, "pid": 9009, "status": 1, "domainName": ["*.allinssl.com"], "certificate": "-----BEGIN CERTIFICATE-----\n...", "endDate": 1786502398}
```
