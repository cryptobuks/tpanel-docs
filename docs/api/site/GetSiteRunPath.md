---
sidebar_position: 9
title: GetSiteRunPath
description: 获取网站运行目录配置
---

# GetSiteRunPath

获取网站的 PHP 运行目录配置。

- **路由**：`POST /site`
- **action**：`GetSiteRunPath`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetSiteRunPath` |
| id | 是 | Integer | 网站 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| runPath | String | 运行目录路径，`/` 表示根目录 |
| dirs | Array | 可选子目录列表 |

## 示例

### 响应

```json
{"runPath": "/", "dirs": ["/"]}
```
