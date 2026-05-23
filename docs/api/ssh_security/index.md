---
sidebar_position: 0
title: SSH 安全
description: 宝塔面板 SSH 安全 API — SSH 配置查询与安全漏洞扫描
keywords: [宝塔面板, API, SSH 安全, SSH 配置, sshd, BT Panel]
---

# SSH 安全 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /ssh_security` | 已验证 2 个接口

查询和扫描 SSH 安全配置，检测 `sshd_config` 中的安全漏洞。

## 接口列表

- [get_config](./get_config.md) — 获取 SSH 安全配置
- [san_ssh_security](./san_ssh_security.md) — SSH 安全漏洞扫描
