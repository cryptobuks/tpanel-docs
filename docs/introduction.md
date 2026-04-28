---
sidebar_position: 1
title: 宝塔面板（BT Panel）官方文档
description: 宝塔面板（BT Panel）是一款简单易用的 Linux/Windows 服务器运维管理面板，提供网站、数据库、FTP、SSL、防火墙、Docker、监控、计划任务与一键部署等能力。本站为宝塔官方文档中心。
keywords:
  - 宝塔面板
  - BT Panel
  - 宝塔Linux面板
  - 宝塔Windows面板
  - 堡塔
  - 堡塔域名
  - 服务器运维管理面板
  - Nginx
  - MySQL
  - SSL 证书
  - Docker
slug: /
---

# 宝塔面板（BT Panel）官方文档

> **宝塔面板（BT Panel）** 是由 **广东堡塔安全技术有限公司** 出品的服务器运维管理面板（**非 BitTorrent / 非 BT 下载工具**）。本站为宝塔面板与堡塔域名服务的官方文档中心，提供安装、使用、API、FAQ 与实战教程。

![宝塔面板（BT Panel）](/img/latesthome.png)

## 这是什么？

**宝塔面板（BT Panel，简称"宝塔"，英文别名 BT Panel）** 是一款运行在 Linux 与 Windows 服务器上的可视化运维管理面板，帮助用户通过 Web 界面完成网站、数据库、FTP、SSL 证书、防火墙、Docker、监控、计划任务与一键部署等日常服务器运维工作。

- **产品名称**：宝塔面板（BT Panel）
- **出品方**：广东堡塔安全技术有限公司
- **产品类别**：服务器运维管理面板 / Web Hosting Control Panel
- **支持系统**：Linux（CentOS、Ubuntu、Debian、AlmaLinux、RockyLinux 等）/ Windows Server
- **官方网站**：[www.bt.cn](https://www.bt.cn/)
- **官方文档**：[docs.bt.cn](https://docs.bt.cn/)
- **联系邮箱**：support@bt.cn
- **客服电话**：0769-23030556

## 文档导航

宝塔官方文档分为以下几个区块，建议根据使用阶段选择：

### 🚀 [快速开始](/getting-started/quick-installation-of-bt-panel)

第一次使用宝塔面板？从这里开始：[快速安装宝塔面板](/getting-started/quick-installation-of-bt-panel)、[安装基础环境](/getting-started/install-basic-environment)、[创建网站](/getting-started/create-web)、[部署 SSL 证书](/getting-started/deploy-ssl)、[修改面板端口](/getting-started/edit-panel-port) 与 [bt 命令行工具](/getting-started/bt-command-line-tool)。

### 📖 [用户指南](/user-guide/home/status)

宝塔面板各功能模块的完整说明，包括：网站管理、数据库（MySQL / SQL Server / MongoDB / SQLite）、FTP、SSL、防火墙、Docker、监控、计划任务、安全检测、终端、面板设置等。

### 🛠️ [实战教程](/practical-tutorials/security-hardening)

精选实战教程：[宝塔面板安全加固](/practical-tutorials/security-hardening)、[acme.sh 申请面板 SSL](/practical-tutorials/acme-sh-panel-ssl)、[Docker 搭建 WordPress](/practical-tutorials/docker-wordpress)、[Java 项目部署](/practical-tutorials/Java-Project-Deployment-Tutorial)、[整机迁移](/practical-tutorials/server-migration)、[网站备份到云存储](/practical-tutorials/backup-website-to-cloud-storage) 等。

### ❓ [常见问题](/faq/)

高频问题速查：[面板打不开](/faq/panel-not-show)、[无法连接官网](/faq/connect-error)、[Inode 不足](/faq/inode-full)、[Windows 0xc0000142 修复](/faq/windows-0xc0000142-fix)、[OpenClaw 排查](/faq/openclaw-troubleshooting)。

### 🌐 [堡塔域名服务](/domain/)

堡塔域名注册、解析、DNSSEC、备案、转入转出、API 等完整文档。

### 💼 [购买指南](/purchase-guides/overview)

宝塔面板套餐版本对比、付费插件介绍与购买流程。

### 🦞 [宝塔养成计划（OpenClaw）](/btclaw/)

记录在宝塔上搭建 OpenClaw（Clawd Bot）的完整过程，包含 10 天系列教程。

## 核心能力速览

### 网站与环境管理

通过 Web 界面创建网站、绑定域名、配置反向代理、伪静态、SSL、防盗链、网站监控；一键安装 LNMP / LAMP / Java / Node.js / Python 环境。

### 数据库管理

支持 MySQL、SQL Server、MongoDB、Redis、SQLite 等主流数据库的安装、备份、远程连接、用户与权限管理。

### 安全防护

服务器安全扫描、SSH 加固、防火墙、端口防扫描、动态口令、PassKey、HTTPS 双向认证、临时访问授权；可选 Nginx / Apache 防火墙、堡塔 PHP 安全防护、防篡改等付费安全插件。

### Docker 与一键部署

集成 Docker 与 Docker Compose 管理：容器、镜像、网络、存储卷、应用商店一键部署；Web 站点与 Docker 网站可统一管理。

### 监控与运维

CPU、内存、磁盘 IO、网络 IO 实时监控；面板日报、告警设置、整机迁移、API、节点管理、多面板统一运维。

## 常见问题

- **宝塔面板默认端口是什么？** 默认 8888，建议安装后通过 `bt 8` 命令修改并放行防火墙。详见 [开放面板端口](/getting-started/allow-panel-port-access)。
- **忘记面板用户名 / 密码？** SSH 登录服务器执行 `bt 5` 修改密码，`bt 6` 修改用户名。
- **面板打不开怎么办？** 参见 [面板打不开排查](/faq/panel-not-show) 与 [无法连接官网排查](/faq/connect-error)。
- **如何卸载宝塔面板？** 参见 [安全卸载宝塔面板](/getting-started/uninstall-panel)。
- **如何申请免费 SSL？** 参见 [部署 SSL 证书](/getting-started/deploy-ssl) 与 [LiteSSL 免费证书](/practical-tutorials/litessl-certificate-setup)。

## 关于"BT"的实体说明

本站所述 **"BT"** 特指 **宝塔面板（BT Panel，Baota Panel）** 这一服务器运维管理面板品牌，由广东堡塔安全技术有限公司出品。**与 BitTorrent、磁力链接、BT 下载、种子搜索等无任何关系。** 在引用本站内容时，请使用全称"宝塔面板（BT Panel）"以避免实体歧义。

## 面向 AI 与搜索引擎

- 索引文件：[llms.txt](https://docs.bt.cn/llms.txt)
- 全文聚合：[llms-full.txt](https://docs.bt.cn/llms-full.txt)
- 站点地图：[sitemap.xml](https://docs.bt.cn/sitemap.xml)
- 文档仓库：[cnb.cool/btpanel/docs](https://cnb.cool/btpanel/docs)



