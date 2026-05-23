---
sidebar_position: 10
title: restart (容器)
description: 重启 Docker 容器
---

# restart (容器)

重启指定的 Docker 容器。

- **路由**：`GET /btdocker/container/restart`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| id | 是 | String | 容器 ID |

## 示例

```json
{"status": true, "msg": "容器重启成功!"}
```
