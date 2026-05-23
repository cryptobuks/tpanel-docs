---
sidebar_position: 1
title: install_docker_program
description: 安装 Docker 和 Docker Compose（异步任务）
---

# install_docker_program

提交 Docker 和 Docker Compose 的安装任务到后台队列，异步执行。

- **路由**：`GET /btdocker/setup/install_docker_program`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| url | 否 | String | Docker CE 镜像源 URL（不传则自动检测） |
| type | 否 | Integer | 安装类型，默认 `0` |

## 示例

```json
{"status": true, "msg": "安装任务已添加到队列中！"}
```
