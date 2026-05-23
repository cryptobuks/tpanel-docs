---
sidebar_position: 32
title: remove_server_proxy
description: 删除 Java 项目的反向代理规则
---

# remove_server_proxy

删除指定 Java 项目的某条反向代理规则。

- **路由**：`GET /mod/java/project/remove_server_proxy/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | String | 项目名称（注意是 `site_name`） |
| proxy_id | 是 | String | 代理规则 ID（通过 `server_proxy_list` 获取） |

## 示例

```json
{"status": true, "msg": "删除成功"}
```
