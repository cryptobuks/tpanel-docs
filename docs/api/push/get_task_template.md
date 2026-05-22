---
sidebar_position: 3
title: get_task_template
description: 获取消息推送任务模板列表
---

# get_task_template

获取消息推送的告警任务模板列表。

- **路由**：`POST /push`
- **action**：`get_task_template`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_task_template` |

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |
