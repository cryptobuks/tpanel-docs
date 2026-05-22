---
sidebar_position: 14
title: get_mysql_status
description: 检查 MySQL 是否已安装
---

# get_mysql_status

检查本地 MySQL 是否已安装。

- **路由**：`POST /database`
- **action**：`get_mysql_status`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_mysql_status` |

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "本地数据库已安装"}
```
