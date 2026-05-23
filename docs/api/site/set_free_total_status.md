---
sidebar_position: 55
title: set_free_total_status
description: 设置网站的免费流量限制状态
---

# set_free_total_status

设置指定网站的免费流量限制开关，也可设为 `global` 进行全局配置。

- **路由**：`POST /site`
- **action**：`set_free_total_status`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_free_total_status` |
| site_id | 是 | String | 网站 ID，传 `"global"` 设置全局 |
| status | 是 | Integer | `1` 开启，`0` 关闭 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |
| msg | String | `设置成功` |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_free_total_status&site_id=1&status=1
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```

## 相关接口

- [get_free_total_status](./get_free_total_status.md) — 查询状态
