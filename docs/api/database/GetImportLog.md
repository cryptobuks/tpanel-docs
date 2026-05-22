---
sidebar_position: 20
title: GetImportLog
description: 获取数据库导入日志和状态
---

# GetImportLog / GetImportStatus

获取数据库导入操作的日志和状态。

- **路由**：`POST /database`

## GetImportLog

获取当前导入操作的实时日志输出。

### 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetImportLog` |

```
Starting to import the database!
=====================================================
```

## GetImportStatus

获取当前导入状态。

### 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetImportStatus` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"db_name": ""}
```

`db_name` 为空表示无正在进行的导入操作。
