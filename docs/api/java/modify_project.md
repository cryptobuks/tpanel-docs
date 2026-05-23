---
sidebar_position: 24
title: modify_project
description: 修改 Java 项目的配置
---

# modify_project

修改 Java 项目的运行配置（JDK、启动命令、端口、备注等）。

- **路由**：`GET /mod/java/project/modify_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| project_cmd | 是 | String | 启动命令 |
| project_ps | 否 | String | 备注 |
| project_jdk | 否 | String | JDK 路径 |
| port | 否 | Integer | 运行端口 |

## 示例

```json
{"status": true, "msg": "项目修改成功"}
```
