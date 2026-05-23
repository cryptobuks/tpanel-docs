---
sidebar_position: 30
title: update_composer
description: 更新服务器上的 Composer 到最新版本
---

# update_composer

将服务器上已安装的 Composer 更新到最新版本。

- **路由**：`POST /files`
- **action**：`update_composer`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `update_composer` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 更新成功 |
| msg | String | 结果消息，如 `当前已经是最新版本，无需升级!` |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=update_composer
```

### 响应

```json
{"status": true, "msg": "当前已经是最新版本，无需升级!"}
```
