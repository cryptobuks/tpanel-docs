---
sidebar_position: 14
title: add (存储卷)
description: 创建 Docker 存储卷
---

# add (存储卷)

创建新的 Docker 数据卷。

- **路由**：`GET /btdocker/volume/add`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| name | 是 | String | 存储卷名称 |
| driver | 是 | String | 卷驱动，如 `local` |

## 示例

```json
{"status": true, "msg": "添加成功!"}
```
