---
sidebar_position: 36
title: set_rotate_log
description: 修改日志切割任务的配置
---

# set_rotate_log

修改日志自动切割任务的配置参数。

**前置条件**：需先通过 [set_rotate_log_status](./set_rotate_log_status.md) 开启日志切割服务。

- **路由**：`POST /crontab`
- **action**：`set_rotate_log`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_rotate_log` |
| num | 否 | Integer | 保留日志份数，默认 `10` |
| hour | 否 | String | 执行时间（时），默认 `2` |
| minute | 否 | String | 执行时间（分），默认 `0` |
| stype | 否 | String | 周期类型，默认 `day` |
| log_size | 否 | Float | 日志大小触发值（MB），`0` 不使用大小触发 |
| compress | 否 | String | `"1"` 压缩 / `"0"` 不压缩 |

## 示例

```json
{"status": true, "msg": "修改成功"}
```

## 相关接口

- [set_rotate_log_status](./set_rotate_log_status.md) — 开关日志切割
- [get_rotate_log_config](./get_rotate_log_config.md) — 查看配置
