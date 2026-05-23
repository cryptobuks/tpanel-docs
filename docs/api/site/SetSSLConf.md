---
sidebar_position: 46
title: SetSSLConf
description: 为网站开启 SSL 并批量部署证书（兼容多项目类型）
---

# SetSSLConf

为指定网站开启 SSL（HTTPS），兼容 Nginx/Apache 以及 PHP/Node/Java/Go 等多种项目类型。

- **路由**：`POST /site`
- **action**：`SetSSLConf`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `SetSSLConf` |
| siteName | 是 | String | 网站域名 |
| first_domain | 否 | String | 主域名（批量部署时传） |
| isBatch | 否 | String | 批量部署标记 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 开启成功 |
| msg | String | `SSL开启成功!` |
| csr | String | PEM 格式证书内容 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=SetSSLConf&siteName=testapi.bt.local
```

### 响应

```json
{"status": true, "msg": "SSL开启成功!", "csr": "-----BEGIN CERTIFICATE-----\n..."}
```
