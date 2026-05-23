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


> 路由 `POST /system` | 已验证 12 个接口

获取服务器系统状态（CPU、内存、磁盘、网络、负载）和管理服务启停。

## 接口列表

- [GetSystemTotal](./GetSystemTotal.md) — 系统统计信息
- [GetDiskInfo](./GetDiskInfo.md) — 磁盘分区信息
- [GetMemInfo](./GetMemInfo.md) — 内存详细信息
- [GetCpuInfo](./GetCpuInfo.md) — CPU 使用率
- [GetLoadAverage](./GetLoadAverage.md) — 系统负载
- [GetNetWork](./GetNetWork.md) — 网络流量信息
- [get_io_info](./get_io_info.md) — 磁盘 IO 速率
- [GetConcifInfo](./GetConcifInfo.md) — 完整环境配置
- [GetAllInfo](./GetAllInfo.md) — 系统全部信息概览
- [ServiceAdmin](./ServiceAdmin.md) — 管理服务启停
- [ClearSystem](./ClearSystem.md) — 清理系统垃圾
- [ReWeb](./ReWeb.md) — 重启面板服务
