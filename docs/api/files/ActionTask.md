---
sidebar_position: 22
title: ActionTask
description: 激活后台任务队列，开始处理积压的文件操作任务
---

# ActionTask

激活后台任务队列，使积压的文件操作任务开始执行。

- **路由**：`POST /files`
- **action**：`ActionTask`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `ActionTask` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 激活成功 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=ActionTask
```

### 响应

```json
{"status": true, "msg": "任务队列已激活"}
```
