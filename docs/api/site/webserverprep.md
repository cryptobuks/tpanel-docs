---
sidebar_position: 30
title: webserverprep
description: Web 服务器环境预检查
---

# webserverprep

Web 服务器环境预检查，用于安装或切换 Web 服务器（Nginx/Apache/OpenLiteSpeed）前验证环境。

- **路由**：`POST /site`
- **action**：`webserverprep`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `webserverprep` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 检查完成 |
| msg | String | 空字符串表示环境正常 |

## 示例

```json
{"status": true, "msg": ""}
```
