---
sidebar_position: 15
title: check_spring_boot_args
description: 校验 Spring Boot 项目的创建参数
---

# check_spring_boot_args

在创建 Spring Boot 项目前校验参数的合法性，返回处理后的参数对象或错误描述。

- **路由**：`GET /mod/java/project/check_spring_boot_args/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| project_jar | 是 | String | jar 文件路径 |
| project_jdk | 是 | String | JDK 路径，如 `/www/server/java/jdk1.8.0_371` |
| run_user | 是 | String | 运行用户 |
| project_cmd | 是 | String | 启动命令 |
| project_ps | 否 | String | 备注 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Object | 校验通过返回处理后的参数字典，失败返回错误字符串 |

## 相关接口

- [create_spring_boot_project](./create_spring_boot_project.md) — 创建项目
