---
sidebar_position: 77
title: HttpToHttps
description: 开启网站的 HTTP 自动跳转 HTTPS
---

# HttpToHttps

为已部署 SSL 证书的网站开启 HTTP → HTTPS 自动跳转。

**前置条件**：网站已部署有效的 SSL 证书。

- **路由**：`POST /site`
- **action**：`HttpToHttps`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `HttpToHttps` |
| siteName | 是 | String | 网站域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=HttpToHttps&siteName=testapi.bt.local
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```
