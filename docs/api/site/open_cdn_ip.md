---
sidebar_position: 25
title: open_cdn_ip
description: 开启 CDN IP 获取（从 X-Forwarded-For 等头获取真实 IP）
---

# open_cdn_ip / get_cdn_ip_settings

管理网站的 CDN IP 获取配置，使网站在 CDN 后能获取真实客户端 IP。

- **路由**：`POST /site`
- **action**：`open_cdn_ip` 或 `get_cdn_ip_settings`

## get_cdn_ip_settings

获取当前 CDN IP 配置。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{
    "cdn_ip": false,
    "cdn_recursive": false,
    "header_cdn": "X-Forwarded-For",
    "white_ips": "0.0.0.0/0,::/0"
}
```

| 参数 | 描述 |
|------|------|
| cdn_ip | 是否开启 CDN IP 获取 |
| cdn_recursive | 是否递归获取 |
| header_cdn | 使用的 HTTP 头 |

## open_cdn_ip

开启 CDN IP 获取。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `open_cdn_ip` |

```json
{"status": true, "msg": "设置成功"}
```
