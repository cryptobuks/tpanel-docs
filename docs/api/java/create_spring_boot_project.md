---
sidebar_position: 6
title: create_spring_boot_project
description: 创建 Spring Boot Java 项目
---

# create_spring_boot_project

将已有的 Spring Boot jar 包创建为面板管理的 Java 项目，支持开机启动、日志管理和状态监控。

**前置条件**：JDK 已安装，jar 文件已上传到服务器。

- **路由**：`GET /mod/java/project/create_spring_boot_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称（唯一） |
| project_jar | 是 | String | jar 文件完整路径 |
| project_jdk | 是 | String | JDK 版本，如 `jdk1.8.0_371` |
| run_user | 是 | String | 运行用户，如 `root` |
| project_cmd | 否 | String | 自定义启动命令 |
| project_ps | 否 | String | 备注 |
| domains | 否 | String | 绑定的域名 |
| port | 否 | Integer | 运行端口 |

## 示例

```json
{"status": true, "msg": "创建成功"}
```

## 相关接口

- [install_jdk_new](./install_jdk_new.md) — 安装 JDK
- [project_list](./project_list.md) — 项目列表
