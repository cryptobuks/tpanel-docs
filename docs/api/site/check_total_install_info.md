---
sidebar_position: 48
title: check_total_install_info
description: 检查网站监控报表插件的安装和版本状态
---

# check_total_install_info

检查「网站监控报表」插件是否已安装、版本是否满足要求以及是否有购买授权。

- **路由**：`POST /site`
- **action**：`check_total_install_info`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `check_total_install_info` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| total_status | Boolean | 插件版本是否满足要求（≥7.6） |
| nginx_status | Boolean | Nginx 状态 |
| buy_status | Boolean | 是否已购买授权 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=check_total_install_info
```

### 响应

```json
{"total_status": false, "nginx_status": true, "buy_status": false}
```
