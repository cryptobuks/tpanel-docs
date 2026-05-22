---
sidebar_position: 15
title: SetLimitNet
description: 设置网站流量限制和并发连接限制
---

# SetLimitNet

设置网站的流量限制、并发连接限制和单连接速率限制。

- **路由**：`POST /site`
- **action**：`SetLimitNet`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `SetLimitNet` |
| id | 是 | Integer | 网站 ID |
| perserver | 是 | Integer | 单服务器最大并发连接数 |
| perip | 是 | Integer | 单 IP 最大并发连接数 |
| limit_rate | 是 | Integer | 单连接速率限制（KB/s） |

> 三个参数均必须大于 0。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 表示设置成功 |
| msg | String | 提示信息 |

## 示例

### 请求

```
POST /site HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=SetLimitNet&id=1&perserver=100&perip=10&limit_rate=512
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```
