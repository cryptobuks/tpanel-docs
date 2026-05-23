---
sidebar_position: 17
title: set_cert
description: 将商用 SSL 证书订单中的证书部署到指定网站
---

# set_cert

从已购买的商用 SSL 证书订单中提取证书并部署到指定网站。与 [SetCertToSite](./SetCertToSite.md) 不同，此方法直接通过订单 ID 获取证书。

- **路由**：`POST /ssl`
- **action**：`set_cert`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_cert` |
| siteName | 是 | String | 目标网站域名 |
| oid | 是 | Integer | 商用证书订单 ID（通过 `get_order_list` 获取） |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 部署成功 |

## 示例

### 请求

```
POST /ssl HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_cert&siteName=testapi.bt.local&oid=800013349
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```

## 相关接口

- [get_order_list](./get_order_list.md) — 获取订单列表
- [get_order_find](./get_order_find.md) — 订单详情
- [SetCertToSite](./SetCertToSite.md) — 从证书夹部署
