---
sidebar_position: 10
title: GetNetWorkApi
description: 获取实时网络流量（API兼容封装）
---

# GetNetWorkApi

与 [GetNetWork](./GetNetWork.md) 行为相同，获取实时网络流量和综合系统数据。

- **路由**：`POST /system`
- **action**：`GetNetWorkApi`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetNetWorkApi` |

## 输出

返回 `network`、`upTotal`、`downTotal`、`up`、`down` 等字段。详见 [GetNetWork](./GetNetWork.md)。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |
