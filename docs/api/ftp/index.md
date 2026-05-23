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

> 路由 `POST /ftp` | 已验证 12 个接口

管理面板 FTP 服务（Pure-FTPd）：用户增删、状态切换、密码修改及端口配置。

## 接口列表

### 用户管理
- [AddUser](./AddUser.md) — 创建 FTP 用户
- [DeleteUser](./DeleteUser.md) — 删除 FTP 用户
- [SetStatus](./SetStatus.md) — 启用/禁用 FTP 用户
- [SetUserPassword](./SetUserPassword.md) — 修改 FTP 用户密码
- [BatchSetUserPassword](./BatchSetUserPassword.md) — 批量修改密码
- [setPort](./setPort.md) — 设置 FTP 端口

### 日志
- [get_login_logs](./get_login_logs.md) — 登录日志
- [get_action_logs](./get_action_logs.md) — 操作日志
- [set_ftp_logs](./set_ftp_logs.md) — 日志开关

### 用户管理（续）
- [ModifyFtpUserAccess](./ModifyFtpUserAccess.md) — 修改用户带宽/空间限制
- [find_ftp](./find_ftp.md) — 按 ID 查找用户

### 分类
- [view_ftp_types](./view_ftp_types.md) — FTP 分类列表
