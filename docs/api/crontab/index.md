---
sidebar_position: 0
title: 计划任务
description: 宝塔面板计划任务 API — 创建、修改、删除和查询 Cron 定时任务
keywords: [宝塔面板, API, 计划任务, Cron, 定时任务, BT Panel]
---

# 计划任务 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /crontab` | 已验证 36 个接口

管理面板计划任务（Cron）：支持 Shell 脚本、URL 请求、数据库备份等多种任务类型的创建与管理。

## 接口列表

### 任务 CRUD

- [AddCrontab](./AddCrontab.md) — 创建计划任务
- [DelCrontab](./DelCrontab.md) — 删除计划任务
- [GetCrontab](./GetCrontab.md) — 获取计划任务列表
- [get_crond_find](./get_crond_find.md) — 查询单个任务
- [modify_crond](./modify_crond.md) — 修改计划任务
- [set_cron_status](./set_cron_status.md) — 启用/禁用
- [set_cron_status_all](./set_cron_status_all.md) — 批量启停

### 日志

- [GetLogs](./GetLogs.md) — 获取任务日志
- [DelLogs](./DelLogs.md) — 清空日志
- [download_logs](./download_logs.md) — 导出日志
- [clear_logs](./clear_logs.md) — 清除日志
- [get_log_path](./get_log_path.md) — 日志路径

### 分类管理

- [get_crontab_types](./get_crontab_types.md) — 分类列表
- [add_crontab_type](./add_crontab_type.md) — 创建分类
- [set_crontab_type](./set_crontab_type.md) — 设置任务分类

### 辅助数据

- [get_zone](./get_zone.md) — 时区列表
- [get_domain](./get_domain.md) — 域名列表
- [get_system_user_list](./get_system_user_list.md) — 系统用户
- [get_crontab_service](./get_crontab_service.md) — crond 服务状态
- [repair_crontab_service](./repair_crontab_service.md) — 修复 crond
- [GetDatabases](./GetDatabases.md) — 数据库列表
- [get_databases](./get_databases.md) — 数据库(简化)
- [GetDataList](./GetDataList.md) — 数据列表(按类型)

### 备份配置

- [get_auto_config](./get_auto_config.md) — 自动备份配置
- [set_auto_config](./set_auto_config.md) — 设置自动备份

### 日志切割

- [get_rotate_log_config](./get_rotate_log_config.md) — 日志切割配置
- [set_rotate_log](./set_rotate_log.md) — 设置日志切割
- [set_rotate_log_status](./set_rotate_log_status.md) — 日志切割开关

### URL/网络

- [check_url_connecte](./check_url_connecte.md) — URL 连通检测

### 其他

- [cancel_top](./cancel_top.md) — 取消置顶
- [set_task_top](./set_task_top.md) — 置顶任务
- [export_crontab_to_json](./export_crontab_to_json.md) — 导出 JSON
- [set_execute_script](./set_execute_script.md) — 执行脚本
- [set_atuo_start_syssafe](./set_atuo_start_syssafe.md) — 系统加固临时关闭
- [get_restart_project_config](./get_restart_project_config.md) — 重启项目配置
- [set_restart_project](./set_restart_project.md) — 设置重启项目
