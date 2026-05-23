---
sidebar_position: 16
title: get_rotate_log_config
description: 获取日志切割任务的配置
---

# get_rotate_log_config

获取面板日志自动切割任务的配置信息。

- **路由**：`POST /crontab`
- **action**：`get_rotate_log_config`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg | Object | 配置详情：`stype`(周期类型)、`log_size`(日志大小)、`num`(保留份数)、`compress`(压缩)、`status`(开关) |

## 示例

```json
{"status": true, "msg": {"stype": "day", "log_size": 0, "num": 10, "compress": false, "status": 1, "hour": 2}}
```
