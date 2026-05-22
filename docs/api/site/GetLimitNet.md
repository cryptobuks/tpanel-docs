---
sidebar_position: 6
title: GetLimitNet
description: 获取网站的流量限制配置（并发、IP、速率）
---

# GetLimitNet

获取指定网站的流量限制和并发连接配置。

- **路由**：`POST /site`
- **action**：`GetLimitNet`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetLimitNet` |
| id | 是 | Integer | 网站 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| perserver | Integer | 单服务器最大并发连接数 |
| perip | Integer | 单 IP 最大并发连接数 |
| limit_rate | Integer | 单连接速率限制（KB/s） |
| value | Integer | 状态值 |

## 示例

### 响应

```json
{"perserver": 100, "perip": 10, "limit_rate": 512, "value": 0}
```
