---
sidebar_position: 2
title: get_config (Docker)
description: 获取 Docker 的安装状态和配置
---

# get_config

获取 Docker 和 Docker Compose 的安装状态以及 Docker 服务运行状态。

- **路由**：`GET /btdocker/setup/get_config`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| service_status | Boolean | Docker 服务运行状态 |
| docker_installed | Boolean | Docker 是否已安装 |
| docker_compose_installed | Boolean | Docker Compose 是否已安装 |

## 示例

```json
{"service_status": true, "docker_installed": true, "docker_compose_installed": false}
```
