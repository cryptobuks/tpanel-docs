---
sidebar_position: 37
title: create_site_tomcat_project
description: 在已有网站下创建 Tomcat 项目（内嵌模式）
---

# create_site_tomcat_project

在已有网站目录下创建 Tomcat 项目。需通过 POST body `data` 参数传递 JSON。

- **路由**：`POST /mod/java/project/create_site_tomcat_project/stype`
- **方法**：POST

## 输入参数（data JSON）

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| domains | 是 | Array\<String\> | 域名列表 |
| tomcat_version | 是 | Integer | Tomcat 版本（如 `9`） |
| project_path | 是 | String | 项目路径 |
| port | 是 | Integer | 端口号 |
| run_user | 是 | String | 运行用户 |
| project_ps | 否 | String | 备注 |
| project_jdk | 否 | String | JDK 路径 |

## 示例

```json
{"status": true, "msg": "项目创建成功"}
```
