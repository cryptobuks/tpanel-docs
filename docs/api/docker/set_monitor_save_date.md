---
sidebar_position: 6
title: set_monitor_save_date
description: 设置 Docker 监控数据的保留天数
---

# set_monitor_save_date

设置 Docker 容器监控数据的保留天数。

- **路由**：`GET /btdocker/setup/set_monitor_save_date`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| save_date | 是 | Integer | 保留天数（正整数） |

## 示例

```json
{"status": true, "msg": "设置成功"}
```
