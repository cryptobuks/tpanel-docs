---
sidebar_position: 26
title: check_url_connecte
description: 检测 URL 是否可连通（用于 URL 监控任务）
---

# check_url_connecte

检测指定 URL 的可连通性，返回 HTTP 状态码和页面内容。

- **路由**：`POST /crontab`
- **action**：`check_url_connecte`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `check_url_connecte` |
| url | 是 | String | 要检测的 URL |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 检测成功 |
| status_code | Integer | HTTP 状态码 |
| txt | String | 页面内容（HTML） |

## 示例

```json
{"status": true, "status_code": 200, "txt": "<!DOCTYPE html>..."}
```
