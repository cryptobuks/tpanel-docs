---
sidebar_position: 21
title: RemoveTask
description: 删除指定的后台任务（文件操作队列）
---

# RemoveTask

删除指定 ID 的后台任务。若任务正在运行（状态 `-1`）则同时终止相关进程。

- **路由**：`POST /files`
- **action**：`RemoveTask`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `RemoveTask` |
| id | 是 | Integer | 任务 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 删除成功 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=RemoveTask&id=999
```

### 响应

```json
{"status": true, "msg": "任务已删除"}
```
