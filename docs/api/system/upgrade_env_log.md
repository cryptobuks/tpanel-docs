---
sidebar_position: 17
title: upgrade_env_log
description: 获取面板环境升级的日志和状态
---

# upgrade_env_log

获取面板 Python 运行环境升级的实时日志和执行状态。

- **路由**：`POST /system`
- **action**：`upgrade_env_log`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg | String | 升级状态描述 |
| data.env_update_running | Boolean | 是否正在升级中 |
| data.log | String | 升级日志内容 |

## 示例

```json
{"status": true, "msg": "环境升级已结束", "data": {"env_update_running": false, "log": "已存在python3.13环境, 退出"}}
```
