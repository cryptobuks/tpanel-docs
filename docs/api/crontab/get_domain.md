---
sidebar_position: 8
title: get_domain
description: 获取所有网站的域名列表（用于计划任务选择）
---

# get_domain

获取面板中所有网站的域名列表，用于计划任务中关联网站。

- **路由**：`POST /crontab`
- **action**：`get_domain`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_domain` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<String\> | 域名列表 |

## 示例

```json
["http://testapi.bt.local", "http://api-test.example.com"]
```
