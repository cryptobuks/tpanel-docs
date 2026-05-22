---
sidebar_position: 11
title: get_ssl_protocol
description: 获取网站 TLS 协议版本配置
---

# get_ssl_protocol / set_ssl_protocol

获取或设置网站的 TLS 协议版本开关。

- **路由**：`POST /site`
- **action**：`get_ssl_protocol` 或 `set_ssl_protocol`

## get_ssl_protocol

### 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_ssl_protocol` |

### 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| TLSv1 | Boolean | TLS 1.0 开关 |
| TLSv1.1 | Boolean | TLS 1.1 开关 |
| TLSv1.2 | Boolean | TLS 1.2 开关 |
| TLSv1.3 | Boolean | TLS 1.3 开关 |

### 响应

```json
{"TLSv1": false, "TLSv1.1": true, "TLSv1.2": true, "TLSv1.3": true}
```

## set_ssl_protocol

### 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `set_ssl_protocol` |
| TLSv1 | 否 | String | `"true"` / `"false"` |
| TLSv1.1 | 否 | String | `"true"` / `"false"` |
| TLSv1.2 | 否 | String | `"true"` / `"false"` |
| TLSv1.3 | 否 | String | `"true"` / `"false"` |

### 响应

```json
{"status": true, "msg": "设置成功"}
```
