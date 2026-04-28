---
sidebar_position: 10
title: "API·启动 DNS 解析记录"
description: POST /api/v1/dns/record/start 接口，恢复已暂停（disabled）的 DNS 解析记录使其重新生效；用于已启用记录时会返回状态冲突错误。
keywords: [DNS API 启动记录, dns/record/start, 解析记录恢复, 堆塔 DNS 接口, record disabled]
tags: [域名 API, 解析记录]
---

# 启动解析记录

## 接口描述

启动（恢复）已暂停的 DNS 解析记录，使其重新开始解析。

**接口地址：** `POST /api/v1/dns/record/start`

:::info 说明
启动记录只能用于已暂停（disabled）的记录，对于已启用（enabled）的记录调用此接口会返回状态冲突错误。
:::

## 输入参数

### 请求示例

```json
{
  "record_id": 2486,
  "domain_type": 1,
  "domain_id": 335
}
```

### 请求参数

| 参数名称 | 必选 | 类型 | 描述 |
|---------|------|------|------|
| record_id | 是 | Integer | 解析记录 ID |
| domain_type | 是 | Integer | 域名类型：1（宝塔内部域名）、2（外部域名） |
| domain_id | 是 | Integer | 域名 ID |

## 输出参数

### 响应示例

**成功响应：**

```json
{
  "code": 0,
  "data": {},
  "msg": "启动解析记录成功",
  "status": true
}
```

**错误响应：**

```json
{
  "code": 409,
  "msg": "记录已经是启动状态",
  "status": false
}
```

### 响应参数

| 参数名称 | 类型 | 描述 |
|---------|------|------|
| code | Integer | 状态码，0 表示成功 |
| status | Boolean | 请求是否成功 |
| msg | String | 返回消息 |
| data | Object | 返回数据（空对象） |