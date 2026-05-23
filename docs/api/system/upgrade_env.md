---
sidebar_position: 16
title: upgrade_env
description: 启动面板运行环境的升级任务
---

# upgrade_env

启动面板 Python 运行环境的升级任务（异步执行）。

- **路由**：`POST /system`
- **action**：`upgrade_env`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 任务已启动 |
| msg | String | `环境升级任务已启动...` |

## 示例

```json
{"status": true, "msg": "环境升级任务已启动...", "data": null}
```

## 相关接口

- [upgrade_env_log](./upgrade_env_log.md) — 查看升级日志
