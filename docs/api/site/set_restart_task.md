---
sidebar_position: 84
title: set_restart_task
description: 设置 Apache/Nginx 守护进程（自动重启）任务
---

# set_restart_task

设置 Apache 或 Nginx 守护进程任务，在 Web 服务异常停止时自动重启。

- **路由**：`POST /site`
- **action**：`set_restart_task`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_restart_task` |
| status | 是 | String | `"1"` 开启，`"0"` 关闭 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_restart_task&status=0
```

### 响应

```json
{"status": true, "msg": "设置成功！"}
```

## 相关接口

- [get_restart_task](./get_restart_task.md) — 查询守护任务状态
