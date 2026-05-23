---
sidebar_position: 3
title: get_list (容器)
description: 获取所有 Docker 容器列表及运行状态
---

# get_list (容器)

获取 Docker 宿主机上所有容器的列表及系统资源信息。

- **路由**：`GET /btdocker/container/get_list`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| online_cpus | Integer | CPU 核心数 |
| mem_total | Integer | 总内存（字节） |
| container_list | Array | 容器列表，每项含 `container_id`、`name`、`status`、`image`、`ports` |

## 示例

```json
{"online_cpus": 2, "mem_total": 4090929152, "container_list": [{"container_id": "ead805da4545", "name": "allinssl_m3xm-allinssl_M3xm-1", "status": "running", "image": "allinssl/allinssl:latest"}], "gpu": 0}
```
