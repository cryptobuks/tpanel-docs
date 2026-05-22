---
sidebar_position: 18
title: set_restart_task
description: MySQL 守护进程配置
---

# set_restart_task / get_restart_task

设置或获取 MySQL 守护进程的自动重启任务配置。

- **路由**：`POST /database`

## get_restart_task

获取当前守护进程任务配置。

```json
{"status": true, "msg": {"id": 2, "name": "[勿删]MySQL守护进程", "type": "minute-n", "where1": "5"}}
```

## set_restart_task

设置守护进程任务。

```json
{"status": true, "msg": "设置成功"}
```

## 相关接口

- [GetValidatePasswordConfig](./GetValidatePasswordConfig.md) — 密码验证配置
- [GetLoginFailed](./GetLoginFailed.md) — 登录失败处理
