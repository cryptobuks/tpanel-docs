---
sidebar_position: 12
title: prune (镜像)
description: 清理所有无用的 Docker 镜像
---

# prune (镜像)

清理 Docker 宿主机上未被任何容器使用的悬空镜像。

- **路由**：`GET /btdocker/image/prune`

## 示例

```json
{"status": true, "msg": "清理成功!"}
```
