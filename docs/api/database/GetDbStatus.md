---
sidebar_position: 10
title: GetDbStatus
description: 获取 MySQL 运行状态和内存配置
---

# GetDbStatus

获取 MySQL 运行时的内存相关配置参数。

- **路由**：`POST /database`
- **action**：`GetDbStatus`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetDbStatus` |

## 输出参数

`mem` 对象包含 MySQL 内存配置：

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| query_cache_size | String | 查询缓存大小 |
| table_open_cache | Integer | 表缓存数量 |
| thread_cache_size | Integer | 线程缓存大小 |
| query_cache_type | String | 查询缓存类型 |
| key_buffer_size | Integer | 索引缓冲大小 |
| tmp_table_size | Integer | 临时表大小 |

## 示例

```json
{"mem": {"query_cache_size": "0", "table_open_cache": 256, "thread_cache_size": 32, "query_cache_type": "OFF"}}
```
