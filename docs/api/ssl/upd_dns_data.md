---
sidebar_position: 3
title: upd_dns_data
description: 修改已有的 DNS API 密钥配置
---

# upd_dns_data

更新已有的 DNS API 密钥配置，可修改备注名称和密钥参数。

- **路由**：`POST /ssl/dnsapi/upd_dns_data`
- **action**：URL 路径 `/ssl/dnsapi/upd_dns_data`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| dns_id | 是 | String | DNS 配置的唯一 ID（通过 `get_dns_data` 获取） |
| ps | 是 | String | 新的备注名称 |
| pdata | 否 | String | JSON 字符串，新的密钥参数（不传则保留原密钥） |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 修改成功 |
| msg | String | `修改成功` |

## 示例

### 请求

```
POST /ssl/dnsapi/upd_dns_data HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

dns_id=619980b49ba5&ps=更新后的备注
```

### 响应

```json
{"status": true, "msg": "修改成功"}
```
