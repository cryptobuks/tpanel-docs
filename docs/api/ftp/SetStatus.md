---
sidebar_position: 3
title: SetStatus
description: 启用或暂停 FTP 用户
---

# SetStatus

启用或暂停指定的 FTP 用户。

- **路由**：`POST /ftp`
- **action**：`SetStatus`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `SetStatus` |
| id | 是 | Integer | FTP 用户 ID（从 `ftps` 表获取） |
| username | 是 | String | FTP 用户名 |
| status | 是 | String | `1` = 启用，`0` = 暂停 |

## 示例

```
POST /ftp HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=SetStatus&id=3&username=api_ftp_doc&status=0
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "操作成功"}
```
