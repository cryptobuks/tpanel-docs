---
sidebar_position: 34
title: get_restart_task
description: 获取 MySQL 守护进程（自动重启）任务的配置
---

# get_restart_task

查询 MySQL 守护进程定时任务的配置状态，该任务在 MySQL 异常停止时自动重启。

- **路由**：`POST /database`
- **action**：`get_restart_task`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_restart_task` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 成功 |
| msg | Object | 任务详情，含 `id`、`name`、`status`(`0`关闭/`1`开启)、`type`、`sBody` 等 |

## 示例

### 请求

```
POST /database HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_restart_task
```

### 响应

```json
{"status": true, "msg": {"id": 2, "name": "[勿删]MySQL守护进程", "status": 0, "type": "minute-n"}}
```

## 相关接口

- [set_restart_task](./set_restart_task.md) — 设置重启任务
