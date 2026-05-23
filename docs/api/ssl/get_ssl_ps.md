---
sidebar_position: 15
title: get_ssl_ps
description: 获取证书夹中证书的备注信息
---

# get_ssl_ps

获取证书夹中指定证书的备注。

- **路由**：`POST /ssl`
- **action**：`get_ssl_ps`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_ssl_ps` |
| id | 是 | Integer | 证书 ID |

## 示例

```json
{"status": true, "msg": [{"ps": "测试备注"}]}
```
