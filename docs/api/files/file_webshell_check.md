---
sidebar_position: 24
title: file_webshell_check
description: 检测单个文件是否为 Webshell 木马
---

# file_webshell_check

对指定文件进行 Webshell（木马）检测。

- **路由**：`POST /files`
- **action**：`file_webshell_check`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `file_webshell_check` |
| filename | 是 | String | 要检测的文件绝对路径 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 无风险，`false` 检测到风险 |
| msg | String | `无风险` 或包含告警信息 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=file_webshell_check&filename=/www/wwwroot/test.php
```

### 响应

```json
{"status": true, "msg": "无风险"}
```
