---
sidebar_position: 21
title: start_tomcat
description: 启动 Tomcat 项目
---

# start_tomcat

启动 Tomcat 类型的 Java 项目。

- **路由**：`GET /mod/java/project/start_tomcat/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| tomcat_version | 是 | String | Tomcat 版本 |

## 示例

```json
{"status": true, "msg": "操作成功"}
```
