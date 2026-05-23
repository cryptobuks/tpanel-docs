---
sidebar_position: 16
title: create_network
description: 创建 Docker 网络
---

# create_network

创建新的 Docker 网络。

- **路由**：`GET /btdocker/network/create_network`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| name | 是 | String | 网络名称 |
| driver | 否 | String | 网络驱动，默认 `bridge` |

## 示例

```json
{"status": true, "msg": "创建网络成功！"}
```
