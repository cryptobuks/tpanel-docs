---
sidebar_position: 0
title: ACME 证书
description: 宝塔面板 ACME 证书 API — Let's Encrypt 免费 SSL 证书申请、DNS 验证、部署
---

# ACME 证书 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /acme` | 管理 Let's Encrypt 等免费 SSL 证书的完整生命周期

支持 HTTP 文件验证、TLS 验证和 DNS 验证三种方式。DNS 验证需先配置 DNS API 密钥（见 [SSL DNS API](../ssl/)。

## 典型流程

### DNS 验证申请（推荐）

1. [apply_cert_api](./apply_cert_api.md) — 创建 ACME 订单
2. [apply_dns_auth](./apply_dns_auth.md) — 自动创建 DNS TXT 记录并完成验证
3. [SetCertToSite](./SetCertToSite.md) — 将签发的证书部署到网站

## 接口列表

### 证书申请
- [apply_cert_api](./apply_cert_api.md) — 创建证书申请订单
- [apply_dns_auth](./apply_dns_auth.md) — DNS 验证并签发证书

### 订单管理
- [get_orders](./get_orders.md) — 获取所有订单列表
- [get_order_find](./get_order_find.md) — 获取指定订单详情
- [remove_order](./remove_order.md) — 删除订单

### 部署与管理
- [SetCertToSite](./SetCertToSite.md) — 将证书部署到网站
- [download_cert](./download_cert.md) — 下载证书文件
- [renew_cert](./renew_cert.md) — 续签证书
