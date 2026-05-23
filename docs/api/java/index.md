---
sidebar_position: 0
title: Java 项目
description: 宝塔面板 Java 项目管理 API — JDK/Tomcat 安装、Spring Boot 项目创建启停、SSL 部署
---

# Java 项目 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `GET|POST /mod/java/project/<方法>/stype` | 已验证 43 个接口

## 接口列表

### 环境管理
- [get_system_info](./get_system_info.md) — JDK/Tomcat 安装状态
- [install_jdk_new](./install_jdk_new.md) — 安装 JDK（异步）
- [install_tomcat_new](./install_tomcat_new.md) — 安装 Tomcat（异步）
- [check_env_for_project](./check_env_for_project.md) — jar 环境检查

### Spring Boot 项目
- [create_spring_boot_project](./create_spring_boot_project.md) — 创建 Spring Boot 项目
- [check_spring_boot_args](./check_spring_boot_args.md) — 校验创建参数
- [project_list](./project_list.md) — 项目列表
- [start_project](./start_project.md) — 启动项目
- [stop_project](./stop_project.md) — 停止项目
- [restart_project](./restart_project.md) — 重启项目
- [force_stop](./force_stop.md) — 强制停止
- [remove_project](./remove_project.md) — 删除项目

### Tomcat 项目
- [create_tomcat_project](./create_tomcat_project.md) — 创建 Tomcat 项目
- [create_site_tomcat_project](./create_site_tomcat_project.md) — 网站内嵌 Tomcat
- [get_tomcat_list](./get_tomcat_list.md) — Tomcat 版本列表
- [modify_tomcat](./modify_tomcat.md) — 修改 Tomcat 配置
- [start_tomcat](./start_tomcat.md) — 启停 Tomcat

### 项目配置
- [modify_project](./modify_project.md) — 修改项目
- [fix_project](./fix_project.md) — 修复项目
- [set_static_path](./set_static_path.md) — 静态文件路径
- [change_log_path](./change_log_path.md) — 日志路径
- [get_project_info](./get_project_info.md) — 项目详情
- [get_load_info](./get_load_info.md) — 系统负载
- [get_jmx_status](./get_jmx_status.md) — JMX 状态
- [get_keep_status](./get_keep_status.md) — 更新任务状态

### 域名与外网
- [bind_extranet](./bind_extranet.md) — 外网映射
- [unbind_extranet](./unbind_extranet.md) — 取消外网映射
- [project_domain_list](./project_domain_list.md) — 域名列表

### 反向代理
- [add_server_proxy](./add_server_proxy.md) — 添加代理
- [server_proxy_list](./server_proxy_list.md) — 代理列表
- [remove_server_proxy](./remove_server_proxy.md) — 删除代理

### 日志
- [get_spring_log_list](./get_spring_log_list.md) — 日志文件列表
- [get_spring_log_data](./get_spring_log_data.md) — 日志内容
- [set_project_log_status](./set_project_log_status.md) — 日志开关
- [config_file_list](./config_file_list.md) — 配置文件列表

### 版本管理
- [get_version_list](./get_version_list.md) — 版本列表
- [now_file_backup](./now_file_backup.md) — 创建备份
- [set_version_ps](./set_version_ps.md) — 版本备注
- [remove_version](./remove_version.md) — 删除版本

### 批量操作
- [multi_set_project](./multi_set_project.md) — 批量启停
- [multi_remove_project](./multi_remove_project.md) — 批量删除

### 其他
- [process_info_for_create](./process_info_for_create.md) — 导入运行中进程
- [keep_option](./keep_option.md) — 更新任务管理
