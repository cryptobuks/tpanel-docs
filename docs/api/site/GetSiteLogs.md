---
sidebar_position: 78
title: GetSiteLogs
description: 获取网站的访问日志内容
---

# GetSiteLogs

获取指定网站的 Web 访问日志内容。

- **路由**：`POST /site`
- **action**：`GetSiteLogs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetSiteLogs` |
| siteName | 是 | String | 网站域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 读取成功 |
| msg | String | 日志内容（可能为空字符串） |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=GetSiteLogs&siteName=testapi.bt.local
```

### 响应

```json
{"status": true, "msg": ""}
```

> `msg` 为空表示暂无访问日志。
