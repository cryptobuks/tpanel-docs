---
sidebar_position: 4
title: del_dns_data
description: 删除已有的 DNS API 密钥配置
---

# del_dns_data

删除指定 ID 的 DNS API 密钥配置。

- **路由**：`POST /ssl/dnsapi/del_dns_data`
- **action**：URL 路径 `/ssl/dnsapi/del_dns_data`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| dns_id | 是 | String | DNS 配置的唯一 ID（通过 `get_dns_data` 获取） |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 删除成功 |
| msg | String | `删除成功` |

## 示例

### 请求

```
POST /ssl/dnsapi/del_dns_data HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

dns_id=619980b49ba5
```

### 响应

```json
{"status": true, "msg": "删除成功"}
```
