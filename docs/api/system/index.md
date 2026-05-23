---
sidebar_position: 0
title: 系统管理
description: 宝塔面板系统管理 API — 获取系统状态、管理服务启停
keywords: [宝塔面板, API, 系统管理, CPU, 内存, 磁盘, 服务管理, BT Panel]
---

# 系统管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::


> 路由 `POST /system` | 已验证 19 个接口

获取服务器系统状态（CPU、内存、磁盘、网络、负载）和管理服务启停。

## 接口列表

### 系统状态

- [GetSystemTotal](./GetSystemTotal.md) — 系统统计信息
- [GetDiskInfo](./GetDiskInfo.md) — 磁盘分区信息
- [GetMemInfo](./GetMemInfo.md) — 内存详细信息
- [GetCpuInfo](./GetCpuInfo.md) — CPU 使用率
- [GetLoadAverage](./GetLoadAverage.md) — 系统负载
- [GetNetWork](./GetNetWork.md) — 网络流量信息
- [GetNetWorkApi](./GetNetWorkApi.md) — 网络流量(API)
- [get_io_info](./get_io_info.md) — 磁盘 IO 速率
- [GetConcifInfo](./GetConcifInfo.md) — 完整环境配置
- [GetAllInfo](./GetAllInfo.md) — 系统全部信息概览
- [set_rname](./set_rname.md) — 磁盘备注

### 服务管理

- [ServiceAdmin](./ServiceAdmin.md) — 管理服务启停
- [ReWeb](./ReWeb.md) — 重启面板服务
- [ReMemory](./ReMemory.md) — 释放内存
- [reload_task](./reload_task.md) — 重启后台任务
- [ClearSystem](./ClearSystem.md) — 清理系统垃圾

### 升级与环境

- [get_upgrade_log](./get_upgrade_log.md) — 面板升级日志
- [upgrade_env](./upgrade_env.md) — 环境升级
- [upgrade_env_log](./upgrade_env_log.md) — 环境升级日志
