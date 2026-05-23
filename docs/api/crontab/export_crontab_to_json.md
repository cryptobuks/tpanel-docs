---
sidebar_position: 22
title: export_crontab_to_json
description: 导出计划任务数据为 JSON 文件
---

# export_crontab_to_json

将指定计划任务的数据导出为 JSON 文件到 `/tmp/` 目录。

- **路由**：`POST /crontab`
- **action**：`export_crontab_to_json`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `export_crontab_to_json` |
| id | 是 | Integer | 任务 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 导出成功 |
| msg | String | 导出文件路径 |

## 示例

```json
{"status": true, "msg": "/tmp/计划任务数据.json"}
```
