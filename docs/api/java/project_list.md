---
sidebar_position: 4
title: project_list
description: 获取所有 Java 项目列表及运行状态
---

# project_list

获取面板中所有 Java 项目（Spring Boot / Tomcat）的列表及运行状态。

- **路由**：`GET /mod/java/project/project_list/stype`
- **方法**：GET

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| data | Array\<Object\> | 项目列表，每项含 `name`、`project_type`、`status`、`port`、`pid` 等 |
| page | String | 分页 HTML |

## 示例

```json
{"page": "<div>...</div>", "data": []}
```

> 空数组表示暂无 Java 项目。
