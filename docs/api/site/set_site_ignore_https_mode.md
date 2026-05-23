---
sidebar_position: 80
title: set_site_ignore_https_mode
description: 设置网站忽略全局 HTTPS 强制跳转
---

# set_site_ignore_https_mode

设置指定网站是否忽略面板全局的 HTTPS 强制跳转规则。

- **路由**：`POST /site`
- **action**：`set_site_ignore_https_mode`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_site_ignore_https_mode` |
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

action=set_site_ignore_https_mode&siteName=testapi.bt.local
```

### 响应

```json
{"status": true, "msg": "设置成功!"}
```
