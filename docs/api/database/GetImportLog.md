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

```
Starting to import the database!
=====================================================
```

## GetImportStatus

获取当前导入状态。

```json
{"db_name": ""}
```

`db_name` 为空表示无正在进行的导入操作。
