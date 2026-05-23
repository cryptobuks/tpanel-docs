---
sidebar_position: 20
title: create_tomcat_project
description: 创建 Tomcat 类型的 Java 项目
---

# create_tomcat_project

基于已安装的 Tomcat 创建 Java Web 项目。

**前置条件**：Tomcat 已通过 `install_tomcat_new` 安装。

- **路由**：`GET /mod/java/project/create_tomcat_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| domain | 是 | String | 绑定域名，如 `myapp.bt.local` |
| tomcat_version | 是 | String | Tomcat 版本：`7` / `8` / `9` / `10` |
| project_path | 是 | String | 项目文件目录 |
| port | 否 | Integer | 端口（默认取 Tomcat 端口） |
| jdk_path | 否 | String | JDK 路径 |
| project_ps | 否 | String | 备注 |

## 示例

```json
{"status": true, "msg": "项目创建成功"}
```

## 相关接口

- [install_tomcat_new](./install_tomcat_new.md) — 安装 Tomcat
- [project_list](./project_list.md) — 项目列表
