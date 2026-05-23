---
sidebar_position: 73
title: set_sites_log_path
description: 设置网站的日志文件存储路径
---

# set_sites_log_path

设置指定网站 Web 日志的存储目录路径。

- **路由**：`POST /site`
- **action**：`set_sites_log_path`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_sites_log_path` |
| log_path | 是 | String | 日志目录路径，**必须是已存在的目录** |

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

action=set_sites_log_path&log_path=/www/wwwlogs
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```
