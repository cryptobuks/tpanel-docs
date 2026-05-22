---
sidebar_position: 2
title: get_push_list
description: 获取推送规则列表（流量告警、站点告警等）
---

# get_push_list / get_push_logs

查看推送规则和推送日志。

- **路由**：`POST /push`

## get_push_list

获取当前配置的推送规则列表。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_push_list` |
| p | 否 | Integer | 页码 |
| limit | 否 | Integer | 每页数量 |

## get_push_logs

获取推送日志记录。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_push_logs` |
| p | 否 | Integer | 页码 |
| limit | 否 | Integer | 每页数量 |

## 相关接口

- [get_modules_list](./get_modules_list.md) — 推送模块列表

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |
