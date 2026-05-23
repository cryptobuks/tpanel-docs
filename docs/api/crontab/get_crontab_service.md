---
sidebar_position: 11
title: get_crontab_service
description: 获取计划任务服务（crond）的运行状态
---

# get_crontab_service

检查系统 crond 服务的运行状态。

- **路由**：`POST /crontab`
- **action**：`get_crontab_service`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 查询成功 |
| data | Object | `{"status": 1}` 运行中 / `{"status": 0}` 已停止 |

## 示例

```json
{"status": true, "msg": "", "data": {"status": 0}}
```
