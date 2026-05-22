---
sidebar_position: 7
title: get_io_info
description: 获取磁盘 IO 读写速率
---

# get_io_info

获取当前磁盘 IO 读写速率（KB/s）。

- **路由**：`POST /system`
- **action**：`get_io_info`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_io_info` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| write | Integer | 磁盘写入速率（KB/s） |
| read | Integer | 磁盘读取速率（KB/s） |

## 示例

### 响应

```json
{"write": 0, "read": 0}
```
