---
sidebar_position: 4
title: get_registry_mirrors
description: 获取 Docker 镜像加速器配置
---

# get_registry_mirrors

获取已配置的 Docker 镜像加速地址。

- **路由**：`GET /btdocker/setup/get_registry_mirrors`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| registry_mirrors | String | 官方镜像加速地址 |
| com_reg_mirrors | Array | 自定义加速地址列表 |

## 示例

```json
{"registry_mirrors": "", "com_reg_mirrors": []}
```
