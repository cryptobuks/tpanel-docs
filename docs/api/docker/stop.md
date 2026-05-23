---
sidebar_position: 8
title: stop (容器)
description: 停止运行中的 Docker 容器
---

# stop (容器)

停止指定的 Docker 容器。

- **路由**：`GET /btdocker/container/stop`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| id | 是 | String | 容器 ID（通过 `get_list` 获取的 `container_id`） |

## 示例

```json
{"status": true, "msg": "停止成功!"}
```
