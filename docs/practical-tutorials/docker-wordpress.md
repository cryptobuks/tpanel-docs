---
sidebar_position: 12
title: 宝塔面板 Docker 一键搭建 WordPress
description: 使用宝塔面板（BT Panel）Docker 模块快速搭建 WordPress 网站，包含 MySQL 容器部署、WordPress 镜像拉取、环境变量配置与反向代理设置，实现环境隔离与快速迁移。
keywords: [宝塔面板, BT Panel, Docker, WordPress, 建站, MySQL, 容器化]
tags: [Docker, WordPress, 建站教程]
---

# Docker 搭建 WordPress

本教程介绍如何使用宝塔面板的 Docker 模块快速搭建 WordPress 网站。通过 Docker 容器化部署，可以实现环境隔离、便捷管理和快速迁移。

## 前置条件

- 已安装宝塔面板
- 服务器内存建议 2GB 以上

## 操作步骤

### 1. 安装 Docker

点击左侧菜单栏中的 **Docker**，如果尚未安装，点击 **安装 Docker** 进行安装。

![Docker 菜单](/img/practical-tutorials/docker-wordpress/docker-menu.png)

### 2. 安装 MySQL 服务

:::warning 重要
安装 WordPress 前需要先安装 Docker 应用商店中的 MySQL 服务。
:::

在 Docker 应用商店中找到 **MySQL**，点击 **安装**。

![Docker 应用商店](/img/practical-tutorials/docker-wordpress/docker-app-store.png)

根据服务器配置选择合适的安装配置：

![MySQL 安装配置](/img/practical-tutorials/docker-wordpress/mysql-install-config.png)

点击 **确认** 开始安装 MySQL。

![MySQL 安装确认](/img/practical-tutorials/docker-wordpress/mysql-install-confirm.png)

等待 MySQL 安装完成并显示 **运行中** 状态。

### 3. 安装 WordPress

MySQL 运行正常后，在 Docker 应用商店中找到 **WordPress**，点击 **安装**。

填写 WordPress 安装配置：

![WordPress 安装配置](/img/practical-tutorials/docker-wordpress/wordpress-install-config.png)

**配置说明：**

| 配置项 | 说明 |
| --- | --- |
| **域名** | 绑定域名，用于浏览器访问（可选） |
| **端口** | 映射到宿主机的端口，可自定义修改 |
| **数据库名** | 可自定义，建议与项目名或域名对应，方便辨别 |
| **数据库用户** | MySQL 用户名，建议与数据库名相同 |
| **数据库密码** | MySQL 用户密码 |

点击 **确定** 开始安装。

![WordPress 安装确认](/img/practical-tutorials/docker-wordpress/wordpress-install-confirm.png)

### 4. 配置 WordPress

安装完成后，通过以下方式访问 WordPress：

- **域名访问**：如果配置了域名，直接访问 `http://您的域名`
- **IP + 端口访问**：访问 `http://服务器IP:端口`

首次访问会进入 WordPress 安装向导：

#### 选择语言

选择 **简体中文**，点击 **继续**。

![WordPress 语言选择](/img/practical-tutorials/docker-wordpress/wordpress-language-select.png)

#### 填写站点信息

填写站点标题、管理员用户名、密码和邮箱等信息：

![WordPress 安装信息](/img/practical-tutorials/docker-wordpress/wordpress-setup-info.png)

点击 **安装 WordPress**，完成安装。

## 安装完成

安装成功后，您可以：

- 访问 `http://您的域名` 或 `http://服务器IP:端口` 查看网站前台
- 访问 `http://您的域名/wp-admin` 或 `http://服务器IP:端口/wp-admin` 进入后台管理