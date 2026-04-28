---
sidebar_position: 40
title: 日志清理工具插件使用教程
description: 使用宝塔面板（BT Panel）免费插件「日志清理工具」一键清理系统日志、软件日志与垃圾文件，释放磁盘空间，适用于磁盘占用过高与资源优化场景。
keywords: [宝塔面板, BT Panel, 日志清理, 磁盘清理, 垃圾文件, 运维工具]
tags: [宝塔面板, 日志清理, 插件, 运维]
---

# 日志清理工具

日志清理工具是宝塔免费插件，主要用于一键清理指定日志和系统垃圾，涵盖回收站、面板日志、数据库日志等内容。

![日志清理工具主界面](/img/practical-tutorials/log-cleaner/image-20260312091047753.png)

## 功能介绍

### 日志清理

![日志清理功能](/img/practical-tutorials/log-cleaner/image-20260312091421506.png)

点击【立即清理】后，系统将扫描并列出所有可清理的日志文件，默认包含以下类型：

- 系统日志
- 邮箱日志
- 网站日志
- 防入侵日志
- Docker 容器日志
- 面板安装日志
- 面板计划任务日志
- 防爆破日志

![选择日志类型](/img/practical-tutorials/log-cleaner/image-20260312091558854.png)

勾选对应日志类型后，点击清理即可。

![清理确认](/img/practical-tutorials/log-cleaner/image-20260312091632793.png)

### 自定义配置

除内置的日志清理项外，还支持自定义配置，满足个性化清理需求。

![自定义配置入口](/img/practical-tutorials/log-cleaner/image-20260312091726110.png)

点击【自定义配置】，可添加需要清理的**目录**、**文件**或**查找目录**。

![选择清理路径](/img/practical-tutorials/log-cleaner/image-20260312091812275.png)

文件和目录均可直接选择对应路径。

**查找文件**支持类正则及多层匹配，可在一个目录下匹配多个含相同关键词的日志文件。

![查找文件配置示例](/img/practical-tutorials/log-cleaner/image-20260312091917174.png)
