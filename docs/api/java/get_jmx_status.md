---
sidebar_position: 27
title: get_jmx_status
description: 获取 Java 项目的 JMX 监控状态
---

# get_jmx_status

检查指定 Spring Boot 项目是否已启用 JMX 监控。

- **路由**：`GET /mod/java/project/get_jmx_status/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": false, "msg": "项目未启用jmx，无法获取jmx信息"}
```
