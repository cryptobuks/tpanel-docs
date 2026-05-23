---
sidebar_position: 42
title: get_restart_task
description: 获取网站自动重启守护任务的配置状态
---

# get_restart_task

查询 Apache/Nginx 守护进程（自动重启）任务的配置状态。

- **路由**：`POST /site`
- **action**：`get_restart_task`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_restart_task` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 成功 |
| msg | Object | 包含 `status` 字段，`0` 关闭 / `1` 开启 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_restart_task
```

### 响应

```json
{"status": true, "msg": {"status": 0}}
```
