---
sidebar_position: 31
title: download_logs
description: 导出计划任务的执行日志到文件
---

# download_logs

将指定计划任务的执行日志导出到 `/tmp/` 目录下的文件中。

- **路由**：`POST /crontab`
- **action**：`download_logs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `download_logs` |
| id | 是 | Integer | 任务 ID |
| filename | 否 | String | 自定义导出文件名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 导出成功 |
| msg | String | 导出文件路径 |

## 示例

```json
{"status": true, "msg": "/tmp/016725dfa2dd9267d8d2ffe68522ed6b.log"}
```
