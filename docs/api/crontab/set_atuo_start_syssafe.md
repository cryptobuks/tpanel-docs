---
sidebar_position: 18
title: set_atuo_start_syssafe
description: 设置系统加固的临时关闭时间
---

# set_atuo_start_syssafe

临时关闭系统加固功能指定分钟数，超时后自动恢复。

- **路由**：`POST /crontab`
- **action**：`set_atuo_start_syssafe`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_atuo_start_syssafe` |
| time | 是 | String | 临时关闭时长（分钟） |

## 示例

```json
{"status": true, "msg": "临时关闭系统加固成功！"}
```
