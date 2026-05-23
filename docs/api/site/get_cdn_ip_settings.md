---
sidebar_position: 43
title: get_cdn_ip_settings
description: 获取 CDN IP 获取的全局配置
---

# get_cdn_ip_settings

获取面板全局的 CDN 客户端真实 IP 获取配置。

- **路由**：`POST /site`
- **action**：`get_cdn_ip_settings`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_cdn_ip_settings` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| cdn_ip | Boolean | CDN IP 获取是否开启 |
| cdn_recursive | Boolean | 是否递归获取 |
| header_cdn | String | CDN 头字段名 |
| white_ips | String | CDN IP 白名单 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_cdn_ip_settings
```

### 响应

```json
{"cdn_ip": false, "cdn_recursive": false, "header_cdn": "X-Forwarded-For", "white_ips": "0.0.0.0/0,::/0"}
```
