---
sidebar_position: 5
title: get_order_find
description: 获取指定 ACME 证书订单的详细信息
---

# get_order_find

获取指定订单的详细信息，包括证书内容。

- **路由**：`POST /acme`
- **action**：`get_order_find`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_order_find` |
| index | 是 | String | 订单索引 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| index | String | 订单索引 |
| domains | Array | 域名列表 |
| status | String | `valid` 有效 / `pending` 待验证 / `expired` 已过期 |
| cert_timeout | Integer | 证书到期时间戳 |
| cert | Object | 证书详情，含 `private_key`、`fullchain` |

## 示例

### 请求

```
POST /acme HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_order_find&index=851cc157ad22888459e59c3cfdc5ac95
```

### 响应

```json
{
  "index": "851cc157ad22888459e59c3cfdc5ac95",
  "domains": ["dnstest.cc"],
  "status": "valid",
  "cert_timeout": 1780111135,
  "cert": {
    "private_key": "-----BEGIN PRIVATE KEY-----\n...",
    "fullchain": "-----BEGIN CERTIFICATE-----\n..."
  }
}
```
