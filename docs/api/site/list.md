---
sidebar_position: 65
title: list
description: 获取网站漏洞扫描的缓存结果
---

# list

获取最近一次网站漏洞扫描的缓存信息，包括扫描结果、漏洞数量和网站总数。

- **路由**：`POST /site`
- **action**：`list`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `list` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| info | Array | 扫描结果缓存（可能为空） |
| time | Integer | 上次扫描时间戳，`0` 表示未扫描 |
| loophole_num | Integer | 发现的漏洞数量 |
| site_num | Integer | 网站总数 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=list
```

### 响应

```json
{"info": [], "time": 0, "loophole_num": 0, "site_num": 1}
```

## 相关接口

- [get_Scan](./get_Scan.md) — 获取扫描结果
