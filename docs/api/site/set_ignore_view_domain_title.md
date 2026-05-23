---
sidebar_position: 49
title: set_ignore_view_domain_title
description: 设置忽略域名推广横幅（关闭面板域名推广信息）
---

# set_ignore_view_domain_title

设置忽略面板域名推广横幅，关闭后在域名相关的页面不再显示推广信息。

- **路由**：`POST /site`
- **action**：`set_ignore_view_domain_title`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_ignore_view_domain_title` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_ignore_view_domain_title
```

### 响应

```json
{"status": true, "msg": "设置成功!"}
```
