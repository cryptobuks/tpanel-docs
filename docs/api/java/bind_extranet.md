---
sidebar_position: 13
title: bind_extranet
description: 为 Java 项目绑定外网域名
---

# bind_extranet

为 Java 项目开通外网映射，需要通过域名参数指定要绑定的域名。

- **路由**：`GET /mod/java/project/bind_extranet/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| domains | 是 | String | 域名列表，格式为 JSON 数组 |

## 示例

```json
{"status": true, "msg": "设置成功"}
```
