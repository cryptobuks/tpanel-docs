---
sidebar_position: 8
title: "API·删除 DNS 解析记录"
description: POST /api/v1/dns/record/delete 接口，以 record_id、domain_id、domain_type 为参数删除指定 DNS 解析记录，删除后立即停止解析且不可恢复，调用前需确认。
keywords: [DNS API 删除记录, dns/record/delete, record_id 参数, 堆塔 DNS 接口, 不可逆删除]
tags: [域名 API, 解析记录]
---

# 删除解析记录

## 接口描述

删除指定的 DNS 解析记录。

**接口地址：** `POST /api/v1/dns/record/delete`

:::warning 警告
删除解析记录是不可逆操作，删除后该记录将立即停止解析。请确认操作后再执行。
:::

## 输入参数

### 请求示例

```json
{
  "record_id": 80,
  "domain_type": 1,
  "domain_id": 75
}
```

### 请求参数

| 参数名称 | 必选 | 类型 | 描述 |
|---------|------|------|------|
| record_id | 是 | Integer | 记录 ID |
| domain_type | 是 | Integer | 域名类型：1（宝塔内部域名）、2（外部域名） |
| domain_id | 是 | Integer | 域名 ID |

## 输出参数

### 响应示例

**成功响应：**

```json
{
  "code": 0,
  "data": {},
  "msg": "删除解析记录成功",
  "status": true
}
```

**错误响应：**

```json
{
  "code": 404,
  "msg": "记录不存在",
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
