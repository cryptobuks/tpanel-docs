---
sidebar_position: 1
title: DeleteSite
description: 删除网站及关联配置
---

# DeleteSite

删除指定网站，包括其 Nginx/Apache 配置、SSL 证书、日志等关联文件。

- **路由**：`POST /site`
- **action**：`DeleteSite`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DeleteSite` |
| id | 是 | Integer | 网站 ID |
| webname | 是 | String | 网站域名 |

> 网站 ID 通过 `/data` 接口查询 `sites` 表获得。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 删除成功 |
| msg | String | `站点删除成功!` |

## 示例

```
POST /site HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=DeleteSite&id=2&webname=demo.bt.local
```

```json
{"status": true, "msg": "站点删除成功!"}
```

## 相关接口

- [AddSite](./AddSite.md) — 创建网站
