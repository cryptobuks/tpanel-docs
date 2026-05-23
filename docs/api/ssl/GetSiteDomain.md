---
sidebar_position: 11
title: GetSiteDomain
description: 获取可用于 SSL 证书申请的站点域名列表
---

# GetSiteDomain

获取面板中所有可用于申请 SSL 证书的域名列表。

- **路由**：`POST /ssl`
- **action**：`GetSiteDomain`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| all | Array\<String\> | 所有域名 |
| site | Array\<String\> | 已关联站点的域名 |

## 示例

```json
{"all": ["testapi.bt.local"], "site": []}
```
