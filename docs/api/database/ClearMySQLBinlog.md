---
sidebar_position: 6
title: ClearMySQLBinlog
description: 清理 MySQL 二进制日志
---

# ClearMySQLBinlog

清理指定天数前的 MySQL 二进制日志文件。

- **路由**：`POST /database`
- **action**：`ClearMySQLBinlog`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `ClearMySQLBinlog` |
| days | 是 | Integer | 保留最近 N 天的日志 |

## 示例

```
POST /database HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=ClearMySQLBinlog&days=7
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "清理完成!"}
```
