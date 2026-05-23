---
sidebar_position: 14
title: get_upgrade_log
description: 获取面板升级日志
---

# get_upgrade_log

获取面板最近一次升级的日志内容。

- **路由**：`POST /system`
- **action**：`get_upgrade_log`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg | String | 升级日志内容，无升级时为空 |

## 示例

```json
{"status": true, "msg": ""}
```
