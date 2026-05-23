---
sidebar_position: 7
title: get_action_logs
description: 获取 FTP 用户的操作日志（上传/下载/重命名/删除）
---

# get_action_logs

获取指定 FTP 用户的操作行为日志，包括上传、下载、重命名、删除等操作记录。

- **路由**：`POST /ftp`
- **action**：`get_action_logs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_action_logs` |
| user_name | 是 | String | FTP 用户名 |
| p | 否 | Integer | 页码 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| page | String | 分页 HTML |
| data | Object | 含 `upload`/`download`/`rename`/`delete` 四个数组 |

## 示例

```json
{"page": "<div>...</div>", "data": []}
```
