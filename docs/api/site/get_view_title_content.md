---
sidebar_position: 50
title: get_view_title_content
description: 获取域名推广横幅的 HTML 内容和显示状态
---

# get_view_title_content

获取面板在域名相关页面显示的推广横幅 HTML 内容及其显示/隐藏状态。

- **路由**：`POST /site`
- **action**：`get_view_title_content`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_view_title_content` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 显示中，`false` 已隐藏 |
| msg | String | 横幅 HTML 内容 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_view_title_content
```

### 响应

```json
{"status": true, "msg": "<span>没有域名? 堡塔域名注册 .com低至54元...</span>"}
```
