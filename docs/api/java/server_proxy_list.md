---
sidebar_position: 31
title: server_proxy_list
description: 获取 Java 项目的反向代理规则列表
---

# server_proxy_list

获取指定 Java 项目已配置的所有反向代理规则。

- **路由**：`GET /mod/java/project/server_proxy_list/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | String | 项目名称（注意是 `site_name`） |

## 示例

```json
{"status": true, "msg": "ok", "data": [{"proxy_dir": "/api_test/", "status": true, "proxy_id": "a500438b19a", "proxy_port": 8081}]}
```
