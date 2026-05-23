---
sidebar_position: 13
title: GetUserInfo
description: 获取面板绑定的宝塔账号信息
---

# GetUserInfo

获取当前面板绑定的宝塔账号用户名。

**前置条件**：面板已绑定宝塔账号。

- **路由**：`POST /ssl`
- **action**：`GetUserInfo`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| data.username | String | 脱敏后的用户名 |

## 示例

```json
{"status": true, "msg": "获取成功!", "data": {"username": "155********"}}
```
