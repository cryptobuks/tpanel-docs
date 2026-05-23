---
sidebar_position: 39
title: get_site_errlog
description: 获取网站的 Nginx/Apache 错误日志内容
---

# get_site_errlog

获取指定网站的错误日志，自动根据 Web 服务器类型和项目类型定位日志文件。

- **路由**：`POST /site`
- **action**：`get_site_errlog`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_site_errlog` |
| siteName | 是 | String | 网站域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 成功 |
| msg | String | 错误日志内容（可能为空） |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_site_errlog&siteName=testapi.bt.local
```

### 响应

```json
{"status": true, "msg": ""}
```
