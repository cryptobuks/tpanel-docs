---
sidebar_position: 41
title: get_Scan
description: 获取网站漏洞扫描结果缓存
---

# get_Scan

获取最近一次网站漏洞扫描的缓存结果。

- **路由**：`POST /site`
- **action**：`get_Scan`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_Scan` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| info | Array | 扫描结果（可能为空） |
| time | Integer | 扫描时间戳 |
| loophole_num | Integer | 漏洞数量 |
| site_num | Integer | 已扫描网站数 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_Scan
```

### 响应

```json
{"info": [], "time": 1779504854, "loophole_num": 0, "site_num": 1}
```
