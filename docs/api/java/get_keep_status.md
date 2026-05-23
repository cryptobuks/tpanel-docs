---
sidebar_position: 19
title: get_keep_status
description: 获取 Java 项目的更新任务状态
---

# get_keep_status

查询是否有正在进行的项目更新任务。

- **路由**：`GET /mod/java/project/get_keep_status/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 示例

```json
{"status": true, "msg": "没有正在进行的更新任务"}
```
