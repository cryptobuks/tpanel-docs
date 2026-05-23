---
sidebar_position: 11
title: project_domain_list
description: 获取 Java 项目绑定的域名列表
---

# project_domain_list

获取指定 Java 项目已绑定的域名和端口映射。

- **路由**：`GET /mod/java/project/project_domain_list/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "ok", "data": []}
```
