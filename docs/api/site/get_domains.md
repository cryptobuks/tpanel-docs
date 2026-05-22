---
sidebar_position: 32
title: get_domains
description: 获取网站绑定的域名列表
---

# get_domains

获取指定网站绑定的域名列表。

- **路由**：`POST /site`
- **action**：`get_domains`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_domains` |
| siteName | 是 | String | 网站域名 |

返回空数组表示无额外绑定域名。

## 示例

```json
[]
```
