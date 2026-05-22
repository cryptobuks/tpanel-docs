---
sidebar_position: 12
title: GetPushUser
description: 获取数据库消息推送用户列表
---

# GetPushUser

获取数据库相关消息推送的目标用户列表。

- **路由**：`POST /database`
- **action**：`GetPushUser`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetPushUser` |

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "ok", "data": [{"title": "本地服务器", "value": 0}]}
```
