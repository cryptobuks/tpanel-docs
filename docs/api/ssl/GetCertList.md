---
sidebar_position: 8
title: GetCertList
description: 获取面板中所有已部署的 SSL 证书列表
---

# GetCertList

获取面板所有网站已部署的 SSL 证书概览，包括自签名、Let's Encrypt 和商用证书。

- **路由**：`POST /ssl`
- **action**：`GetCertList`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<Object\> | 证书列表，每项含 `issuer`(颁发者)、`subject`(主题)、`notAfter`(到期日)、`dns`(域名)、`endtime`(剩余天数) |

## 示例

```json
[{"issuer": "R13", "issuer_O": "Let's Encrypt", "notAfter": "2026-08-21", "dns": ["dnstest.cc"], "subject": "dnstest.cc", "endtime": 89}]
```
