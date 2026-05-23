---
sidebar_position: 26
title: get_load_info
description: 获取 Java 项目的系统负载信息
---

# get_load_info

获取运行中 Java 项目的 CPU 和内存使用情况。

- **路由**：`GET /mod/java/project/get_load_info/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "success"}
```
