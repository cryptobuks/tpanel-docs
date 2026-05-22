---
sidebar_position: 7
title: GetTimeOut
description: 获取 MySQL 超时配置参数
---

# GetTimeOut

获取 MySQL 的超时和过期相关配置参数。

- **路由**：`POST /database`
- **action**：`GetTimeOut`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetTimeOut` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| default_password_lifetime | String | 默认密码有效期（天），`0` = 永不过期 |
| expire_logs_days | String | 二进制日志过期天数 |
| interactive_timeout | String | 交互连接超时（秒） |
| wait_timeout | String | 非交互连接超时（秒） |

## 示例

```json
{
    "default_password_lifetime": "0",
    "expire_logs_days": "10",
    "interactive_timeout": "28800",
    "wait_timeout": "28800"
}
```
