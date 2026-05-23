---
sidebar_position: 0
title: 项目部署
description: 宝塔面板一键部署 API — 软件包列表、环境检测、部署管理
---

# 项目部署 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /deployment` | 已验证 9 个接口

面板"一键部署"功能，支持快速部署 WordPress、ThinkPHP、可道云等常用软件包。

## 接口列表

- [GetList](./GetList.md) — 可部署的软件包列表
- [GetSiteList](./GetSiteList.md) — 可用网站及框架列表
- [SetupPackage](./SetupPackage.md) — 部署软件包到网站
- [check_project_env](./check_project_env.md) — 环境检测
- [GetSpeed](./GetSpeed.md) — 部署进度
- [GetInLog](./GetInLog.md) — 部署日志
- [AddPackage](./AddPackage.md) — 添加自定义软件包
- [GetPackageOther](./GetPackageOther.md) — 自定义包详情
- [DelPackage](./DelPackage.md) — 删除软件包
