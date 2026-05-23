---
sidebar_position: 5
title: set_registry_mirrors
description: 设置 Docker 官方镜像加速器地址
---

# set_registry_mirrors

设置 Docker 的官方 registry 镜像加速地址。

- **路由**：`GET /btdocker/setup/set_registry_mirrors`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| registry_mirrors | 是 | String | 镜像加速 URL，如 `https://docker.mirrors.ustc.edu.cn` |

## 示例

```json
{"status": true, "msg": "设置成功"}
```
