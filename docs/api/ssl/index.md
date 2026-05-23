---
sidebar_position: 0
title: SSL 证书
description: 宝塔面板 SSL 证书 API — 证书管理、DNS API 密钥配置、Let's Encrypt 申请
---

# SSL 证书 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /ssl` `/ssl/<action>` `/ssl/dnsapi/<action>`

## DNS API 管理

用于配置各 DNS 提供商的 API 密钥，以支持通过 DNS 验证方式自动申请和续签 SSL 证书。

- [get_dns_data](./get_dns_data.md) — 获取 DNS API 配置列表
- [add_dns_data](./add_dns_data.md) — 添加 DNS API 密钥
- [upd_dns_data](./upd_dns_data.md) — 修改 DNS API 配置
- [del_dns_data](./del_dns_data.md) — 删除 DNS API 密钥
