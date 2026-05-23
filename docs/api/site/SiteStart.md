---
sidebar_position: 81
title: SiteStart
description: 启动（启用）指定网站
---

# SiteStart

启动（启用）已停止的网站。

- **路由**：`POST /site`
- **action**：`SiteStart`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `SiteStart` |
| id | 是 | Integer | 网站 ID |
| name | 是 | String | 网站域名 |

> `id` 和 `name` 必须同时传入。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 启用成功 |
| msg | String | `站点已启用` |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=SiteStart&id=1&name=testapi.bt.local
```

### 响应

```json
{"status": true, "msg": "站点已启用"}
```

## 相关接口

- [SiteStop](./SiteStop.md) — 停用网站
