---
sidebar_position: 22
title: GetSiteDomains
description: 获取网站所有绑定域名详情
---

# GetSiteDomains

获取指定网站绑定的所有域名详情，包含 SSL 申请状态、DNS 状态等信息。

- **路由**：`POST /site`
- **action**：`GetSiteDomains`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetSiteDomains` |
| id | 是 | Integer | 网站 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| domains | Array | 域名列表 |
| domains[].name | String | 域名 |
| domains[].binding | Boolean | 是否为子目录绑定 |
| domains[].apply_ssl | Integer | SSL 申请状态 |
| domains[].dns_status | Integer | DNS 状态 |

## 示例

```json
{
    "domains": [
        {"name": "testapi.bt.local", "binding": false, "apply_ssl": 1, "dns_status": 0},
        {"name": "api-test.example.com", "binding": false, "apply_ssl": 1, "dns_status": 0}
    ]
}
```
