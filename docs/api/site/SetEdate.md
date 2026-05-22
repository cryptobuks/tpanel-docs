---
sidebar_position: 14
title: SetEdate
description: 设置网站到期时间
---

# SetEdate

设置网站的到期时间。到期后网站将自动停止。

- **路由**：`POST /site`
- **action**：`SetEdate`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `SetEdate` |
| id | 是 | Integer | 网站 ID |
| edate | 是 | String | 到期日期，`0000-00-00` 表示永久有效 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 表示设置成功 |
| msg | String | 提示信息 |

## 示例

### 请求

```
POST /site HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=SetEdate&id=1&edate=0000-00-00
```

### 响应

```json
{"status": true, "msg": "设置成功,站点到期后将自动停止!"}
```
