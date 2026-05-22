---
sidebar_position: 13
title: SiteStop
description: 停止网站（将网站设为停用状态）
---

# SiteStop / SiteStart

停止或启动指定的网站。

- **路由**：`POST /site`
- **action**：`SiteStop` 或 `SiteStart`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `SiteStop` 或 `SiteStart` |
| id | 是 | Integer | 网站 ID |
| name | 是 | String | 网站域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 表示操作成功 |
| msg | String | `站点已停用` 或 `站点已启用` |

## 示例

### 停止网站

```
POST /site HTTP/1.1
Content-Type: application/x-www-form-urlencoded

request_time=1700000000&request_token=xxx&action=SiteStop&id=1&name=testapi.bt.local
```

```json
{"status": true, "msg": "站点已停用"}
```

### 启动网站

```
action=SiteStart&id=1&name=testapi.bt.local
```

```json
{"status": true, "msg": "站点已启用"}
```
