---
sidebar_position: 9
title: get_cert_list
description: 获取已保存到本地的 SSL 证书列表（含详细信息）
---

# get_cert_list

获取面板证书夹中已保存的 SSL 证书列表，包含签发者、到期时间等详细信息。

- **路由**：`POST /ssl`
- **action**：`get_cert_list`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<Object\> | 证书列表，每项含 `id`、`hash`、`dns`(域名)、`subject`、`info.issuer`、`info.notAfter`(到期日) |

## 示例

```json
[{"id": 2, "hash": "6da02a66...", "dns": ["dnstest.cc"], "subject": "dnstest.cc", "info": {"issuer": "R13", "notAfter": "2026-08-21"}}]
```
