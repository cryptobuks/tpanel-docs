---
sidebar_position: 0
title: SSL 证书
description: 宝塔面板 SSL 证书 API — 商用证书、证书管理、DNS API 密钥配置
---

# SSL 证书 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /ssl` `/ssl/<action>` `/ssl/dnsapi/<action>` `/ssl/data/<action>`

## 商用证书

- [get_order_list](./get_order_list.md) — 证书订单列表
- [get_order_find](./get_order_find.md) — 订单详情（含证书）
- [get_product_list](./get_product_list.md) — 可购买产品
- [GetSSLProduct](./GetSSLProduct.md) — SSL 产品价格
- [GetUserInfo](./GetUserInfo.md) — 账号信息

## 证书管理

- [GetCertList](./GetCertList.md) — 已部署证书列表
- [get_cert_list](./get_cert_list.md) — 已保存证书列表
- [get_cert_info](./get_cert_info.md) — 证书详情
- [GetSiteDomain](./GetSiteDomain.md) — 可用域名列表
- [set_cert](./set_cert.md) — 部署商用证书(按订单)
- [SetCertToSite](./SetCertToSite.md) — 部署证书(按 hash)
- [set_ssl_ps](./set_ssl_ps.md) — 设置证书备注
- [get_ssl_ps](./get_ssl_ps.md) — 获取证书备注

## DNS API 管理

用于配置各 DNS 提供商的 API 密钥，以支持通过 DNS 验证方式自动申请和续签 SSL 证书。

- [get_dns_data](./get_dns_data.md) — 获取 DNS API 配置列表
- [add_dns_data](./add_dns_data.md) — 添加 DNS API 密钥
- [upd_dns_data](./upd_dns_data.md) — 修改 DNS API 配置
- [del_dns_data](./del_dns_data.md) — 删除 DNS API 密钥
