---
sidebar_position: 38
title: get_https_mode
description: 获取面板 HTTPS 全局模式（宽松/严格）
---

# get_https_mode

获取面板 HTTPS 全局模式。`false` 为宽松模式（未部署 SSL 时仍可 HTTP 访问），`true` 为严格模式。

- **路由**：`POST /site`
- **action**：`get_https_mode`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_https_mode` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Boolean | `true` 严格模式，`false` 宽松模式 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_https_mode
```

### 响应

```
false
```
