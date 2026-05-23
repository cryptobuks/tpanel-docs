---
sidebar_position: 0
title: Java 项目
description: 宝塔面板 Java 项目管理 API — JDK/Tomcat 安装、Spring Boot 项目创建启停
---

# Java 项目 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `GET /mod/java/project/<方法>/stype` | 已验证 14 个接口

## 接口列表

### 环境管理
- [get_system_info](./get_system_info.md) — JDK/Tomcat 安装状态
- [install_jdk_new](./install_jdk_new.md) — 安装 JDK（异步）
- [install_tomcat_new](./install_tomcat_new.md) — 安装 Tomcat（异步）

### 项目生命周期
- [create_spring_boot_project](./create_spring_boot_project.md) — 创建 Spring Boot 项目
- [project_list](./project_list.md) — 项目列表
- [start_project](./start_project.md) — 启动项目
- [stop_project](./stop_project.md) — 停止项目
- [restart_project](./restart_project.md) — 重启项目
- [remove_project](./remove_project.md) — 删除项目

### 项目配置
- [project_domain_list](./project_domain_list.md) — 域名列表
- [config_file_list](./config_file_list.md) — 配置文件列表
- [bind_extranet](./bind_extranet.md) — 外网映射
- [unbind_extranet](./unbind_extranet.md) — 取消外网映射
- [process_info_for_create](./process_info_for_create.md) — 导入运行中进程
