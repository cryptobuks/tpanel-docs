---
sidebar_position: 10
title: get_cert_info
description: 获取单个已保存证书的详细信息
---

# get_cert_info

获取证书夹中指定证书的完整信息。

- **路由**：`POST /ssl`
- **action**：`get_cert_info`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_cert_info` |
| ssl_hash | 是 | String | 证书的 hash 值（通过 `get_cert_list` 获取） |

## 示例

```json
{"id": 2, "hash": "6da02a66...", "dns": ["dnstest.cc"], "info": {"issuer": "R13", "notAfter": "2026-08-21"}}
```

## 相关接口

- [get_cert_list](./get_cert_list.md) — 证书列表
