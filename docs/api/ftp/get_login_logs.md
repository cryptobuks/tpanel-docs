---
sidebar_position: 6
title: get_login_logs
description: 获取 FTP 用户的登录日志
---

# get_login_logs

获取指定 FTP 用户的登录历史记录。

- **路由**：`POST /ftp`
- **action**：`get_login_logs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_login_logs` |
| user_name | 是 | String | FTP 用户名 |
| p | 否 | Integer | 页码，默认 `1` |
| limit | 否 | Integer | 每页条数 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| page | String | 分页 HTML |
| data | Array | 登录日志列表 |

## 示例

```json
{"page": "<div>...</div>", "data": []}
```
