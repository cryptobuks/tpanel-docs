---
sidebar_position: 30
title: add_server_proxy
description: 为 Java 项目添加反向代理规则
---

# add_server_proxy

为指定 Java 项目添加反向代理规则。

- **路由**：`GET /mod/java/project/add_server_proxy/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | String | 项目名称（注意是 `site_name`） |
| proxy_port | 是 | Integer | 代理端口 |
| status | 是 | String | `"1"` 启用 |
| proxy_dir | 否 | String | 代理路径，如 `/api_test` |

## 示例

```json
{"status": true, "msg": "添加成功"}
```
