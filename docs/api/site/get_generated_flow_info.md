---
sidebar_position: 47
title: get_generated_flow_info
description: 获取网站流量统计摘要信息
---

# get_generated_flow_info

获取网站的流量统计摘要，包括请求数和流量总量。

需要安装「网站监控报表」插件。

- **路由**：`POST /site`
- **action**：`get_generated_flow_info`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_generated_flow_info` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| length | Integer | 总流量（字节） |
| request | Integer | 总请求数 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_generated_flow_info
```

### 响应

```json
{"length": 0, "request": 0}
```
