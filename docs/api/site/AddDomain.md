---
sidebar_position: 18
title: AddDomain
description: 为网站添加新域名绑定
---

# AddDomain

为已有网站添加额外域名绑定。

- **路由**：`POST /site`
- **action**：`AddDomain`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `AddDomain` |
| id | 是 | Integer | 网站 ID |
| webname | 是 | String | 网站主域名 |
| domain | 是 | String | 要添加的新域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| domains | Array | 添加后的完整域名列表 |

## 示例

### 请求

```
POST /site HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=AddDomain&id=1&webname=testapi.bt.local&domain=new.example.com
```

### 响应

```json
{"domains": [{"name": "testapi.bt.local"}, {"name": "api-test.example.com"}, {"name": "new.example.com"}]}
```
