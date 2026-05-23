---
sidebar_position: 9
title: start (容器)
description: 启动已停止的 Docker 容器
---

# start (容器)

启动指定的 Docker 容器。

- **路由**：`GET /btdocker/container/start`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| id | 是 | String | 容器 ID |

## 示例

```json
{"status": true, "msg": "启动成功!"}
```
