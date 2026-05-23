---
sidebar_position: 0
title: Docker
description: 宝塔面板 Docker API — 容器、镜像、网络、存储卷、Compose 管理、应用商店
---

# Docker API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `GET /btdocker/<模块>/<方法>` | `POST /mod/docker/com/<方法>/stype`

## 接口列表

### 安装与配置 (GET /btdocker/setup/)
- [install_docker_program](./install_docker_program.md) — 安装 Docker
- [get_config](./get_config.md) — Docker 服务状态
- [get_registry_mirrors](./get_registry_mirrors.md) — 镜像加速配置
- [set_registry_mirrors](./set_registry_mirrors.md) — 设置镜像加速
- [set_monitor_save_date](./set_monitor_save_date.md) — 监控数据保留天数

### 容器管理 (GET /btdocker/container/)
- [get_list](./get_list.md) — 所有容器列表
- [stop](./stop.md) — 停止容器
- [start](./start.md) — 启动容器
- [restart](./restart.md) — 重启容器
- [get_cmd_log](./get_cmd_log.md) — 容器执行日志
- [prune](./prune_container.md) — 清理无用容器

### 镜像管理 (GET /btdocker/image/)
- [image_list](./image_list.md) — 本地镜像列表
- [prune](./prune_image.md) — 清理无用镜像

### 存储卷 (GET /btdocker/volume/)
- [get_volume_list](./get_volume_list.md) — 存储卷列表
- [add](./add_volume.md) — 创建存储卷

### 网络 (GET /btdocker/network/)
- [get_host_network](./get_host_network.md) — 网络列表
- [create_network](./create_network.md) — 创建网络
- [prune](./prune_network.md) — 清理无用网络

### 仓库 (GET /btdocker/registry/)
- [registry_list](./registry_list.md) — 镜像仓库列表
- [set_remark](./set_remark.md) — 设置仓库备注

### 模板与项目 (GET /btdocker/compose/ /btdocker/project/)
- [template_list](./template_list.md) — Compose 模板列表
- [get_project_list](./get_project_list.md) — Docker 项目列表

### 应用商店 (POST /mod/docker/com/)
- [get_apps](./get_apps.md) — 应用列表（289个）
- [create_app](./create_app.md) — 安装应用（已实测安装 MySQL）
- [get_dependence_apps](./get_dependence_apps.md) — 查询依赖应用
- [get_apphub_config](./get_apphub_config.md) — 应用商店配置
- [install_apphub](./install_apphub.md) — 初始化应用商店环境
