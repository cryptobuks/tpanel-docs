---
sidebar_position: 31
title: create_flow_rule
description: 创建网站流量规则
---

# create_flow_rule

创建网站流量统计规则。

- **路由**：`POST /site`
- **action**：`create_flow_rule`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `create_flow_rule` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "创建成功"}
```

## 相关接口

- [get_generated_flow_info](./get_generated_flow_info.md) — 查看流量统计
