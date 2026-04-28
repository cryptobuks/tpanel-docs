---
sidebar_position: 8
title: "删除解析记录"
description: 宝塔面板（BT Panel）API 接口模块「删除解析记录」操作指南。删除解析记录。本文介绍操作步骤、参数说明与注意事项，帮助用户在面板中高效完成相关运维任务。
keywords: [宝塔面板, "BT Panel", API, 删除解析记录]
tags: [API, 删除解析记录]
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
