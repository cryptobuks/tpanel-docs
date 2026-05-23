---
sidebar_position: 61
title: multiple_basedir
description: 批量为多个网站设置防跨站攻击（open_basedir）状态
---

# multiple_basedir

批量为多个网站开启或关闭防跨站攻击保护（PHP `open_basedir` 限制）。

- **路由**：`POST /site`
- **action**：`multiple_basedir`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `multiple_basedir` |
| site_ids | 是 | String | JSON 数组，网站 ID 列表 `[1, 2, 3]` |
| stat | 是 | String | `"open"` 开启，`"close"` 关闭 |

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

action=multiple_basedir&site_ids=[]&stat=open
```

### 响应

```json
{"succeed": [], "errors": []}
```
