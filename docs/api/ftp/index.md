---
sidebar_position: 0
title: FTP 管理
description: 宝塔面板 FTP 管理 API — Pure-FTPd 用户管理
---

# FTP 管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::


> 路由 `POST /ftp` | 已验证 4 个接口 | 依赖 Pure-FTPd

:::info 前置条件
需要在面板软件商店中安装 Pure-FTPd 服务。
:::

## 参数命名注意

不同接口的用户名参数名不一致：

| 接口 | 参数名 |
|------|--------|
| AddUser | `ftp_username` |
| DeleteUser | `username` |
| SetUserPassword | `ftp_username` |
| SetStatus | `username` |

## 获取 FTP 用户 ID

```bash
action=getData&table=ftps&type=-1
```

## 接口列表

- [AddUser](./AddUser.md) — 创建用户
- [DeleteUser](./DeleteUser.md) — 删除用户
- [SetUserPassword](./SetUserPassword.md) — 修改密码 / 启停用户
- [setPort](./setPort.md) — 修改监听端口
