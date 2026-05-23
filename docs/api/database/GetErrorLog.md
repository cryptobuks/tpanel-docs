---
sidebar_position: 30
title: GetErrorLog
description: 获取 MySQL 错误日志文件路径和内容
---

# GetErrorLog

获取 MySQL 数据库的错误日志文件路径。返回 MySQL 数据目录下 `.err` 结尾的错误日志文件。

- **路由**：`POST /database`
- **action**：`GetErrorLog`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetErrorLog` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 成功读取 |
| msg | String | 日志文件路径或错误信息 |

## 示例

### 请求

```
POST /database HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=GetErrorLog
```

### 响应

```json
{"status": true, "msg": "/www/server/data/apitest.err"}
```
