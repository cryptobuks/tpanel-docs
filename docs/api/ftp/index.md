---
sidebar_position: 0
title: FTP 管理
description: 宝塔面板 FTP 管理 API — FTP 用户创建、删除、密码修改与端口设置
keywords: [宝塔面板, API, FTP 管理, FTP 用户, Pure-FTPd, BT Panel]
---

# FTP 管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /ftp` | 已验证 5 个接口

管理面板 FTP 服务（Pure-FTPd）：用户增删、状态切换、密码修改及端口配置。

## 接口列表

- [AddUser](./AddUser.md) — 创建 FTP 用户
- [DeleteUser](./DeleteUser.md) — 删除 FTP 用户
- [SetStatus](./SetStatus.md) — 启用/禁用 FTP 用户
- [SetUserPassword](./SetUserPassword.md) — 修改 FTP 用户密码
- [setPort](./setPort.md) — 设置 FTP 端口
