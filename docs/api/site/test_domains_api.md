---
sidebar_position: 60
title: test_domains_api
description: 测试域名是否已配置有效的 DNS API 密钥
---

# test_domains_api

检查指定域名是否已配置有效的 DNS API 密钥，用于 SSL 证书自动续签等场景。

- **路由**：`POST /site`
- **action**：`test_domains_api`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `test_domains_api` |
| domains | 是 | String | JSON 数组，域名列表 `["example.com"]` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 每个域名的检测结果对象列表 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=test_domains_api&domains=["test.com"]
```

### 响应

```json
[{}]
```

> 返回 `[{}]` 表示该域名未找到对应的 DNS API 密钥配置。
