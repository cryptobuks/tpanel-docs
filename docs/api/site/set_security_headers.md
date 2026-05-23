---
sidebar_position: 57
title: set_security_headers
description: 为网站设置 HTTP 安全响应头
---

# set_security_headers

为指定网站配置 HTTP 安全响应头（如 X-Frame-Options、X-Content-Type-Options 等）。

- **路由**：`POST /site`
- **action**：`set_security_headers`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_security_headers` |
| site_name | 是 | String | 网站域名 |
| security_info | 是 | String | JSON 字符串，安全头配置，如 `{"X-Frame-Options":"SAMEORIGIN"}` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |
| msg | String | `设置成功` |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_security_headers&site_name=testapi.bt.local&security_info={"X-Frame-Options":"SAMEORIGIN"}
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```
