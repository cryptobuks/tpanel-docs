---
sidebar_position: 31
title: GetImportStatus
description: 获取 MySQL 数据库导入的实时状态
---

# GetImportStatus

查询当前正在进行的 SQL 文件导入操作的进度和状态。

- **路由**：`POST /database`
- **action**：`GetImportStatus`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetImportStatus` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| db_name | String | 正在导入的数据库名称，空字符串 `""` 表示无导入任务 |

## 示例

### 请求

```
POST /database HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=GetImportStatus
```

### 响应

```json
{"db_name": ""}
```

> 有导入任务时返回 `{"db_name": "bt_api_test"}` 等。
