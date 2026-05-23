---
sidebar_position: 70
title: multiple_limit_net
description: 批量为多个网站设置流量限制
---

# multiple_limit_net

批量为多个网站设置并发连接数和流量限制。

- **路由**：`POST /site`
- **action**：`multiple_limit_net`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `multiple_limit_net` |
| site_ids | 是 | String | JSON 数组，网站 ID 列表 `[1,2,3]` |
| perserver | 是 | Integer | 每个服务器最大并发连接数 |
| perip | 是 | Integer | 每个 IP 最大并发连接数 |
| limit_rate | 是 | Integer | 每个连接限速（KB/s） |
| close_limit_net | 是 | String | `"1"` 关闭限制 / `"0"` 开启限制 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| succeed | Array | 设置成功的网站列表 |
| errors | Array | 设置失败的网站列表 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=multiple_limit_net&site_ids=[1]&perserver=100&perip=10&limit_rate=1024&close_limit_net=0
```

### 响应

```json
{"succeed": [{"status": true, "id": 1}], "errors": []}
```
