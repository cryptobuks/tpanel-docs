---
sidebar_position: 14
title: set_ssl_ps
description: 修改证书夹中证书的备注信息
---

# set_ssl_ps

修改证书夹中指定证书的备注。

- **路由**：`POST /ssl`
- **action**：`set_ssl_ps`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_ssl_ps` |
| id | 是 | Integer | 证书 ID |
| ps | 是 | String | 新的备注内容 |

## 示例

```json
{"status": true, "msg": "修改成功"}
```
