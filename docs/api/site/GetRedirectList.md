---
sidebar_position: 89
title: GetRedirectList
description: 获取网站的重定向规则列表
---

# GetRedirectList

获取指定网站已配置的所有重定向规则。

- **路由**：`POST /site`
- **action**：`GetRedirectList`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetRedirectList` |
| sitename | 是 | String | 网站域名（注意小写） |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<Object\> | 重定向规则列表，每项含 `redirectname`、`tourl`、`redirectdomain`、`redirectpath`、`type` 等 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=GetRedirectList&sitename=testapi.bt.local
```

### 响应

```json
[{"sitename": "testapi.bt.local", "redirectname": "old_site", "tourl": "http://example.com", "redirectdomain": ["old.example.com"], "redirectpath": "/", "type": 0}]
```
