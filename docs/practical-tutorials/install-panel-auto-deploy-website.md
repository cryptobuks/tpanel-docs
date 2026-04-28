---
sidebar_position: 30
title: 宝塔面板安装与网站自动部署
description: 使用宝塔面板（BT Panel）一键安装功能，在安装面板的同时自动部署 WordPress、ThinkPHP 或空站点，快速完成服务器初始化与建站，适用于快速上线场景。
keywords: [宝塔面板, BT Panel, 一键部署, WordPress, ThinkPHP, 快速安装, 自动建站]
tags: [宝塔面板, WordPress, ThinkPHP, 一键部署, 快速安装]
---

# 宝塔面板安装与网站自动部署

## 功能介绍

宝塔面板新推出了一键安装功能，可在安装面板的同时自动部署网站架构和对应的 Web 服务组件。

![功能介绍](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115145945087.png)

支持的网站类型：
- WordPress
- ThinkPHP-5.0
- 空站点

可选的组件版本：

**Nginx：** 1.24、1.26、1.28

**MySQL：** 5.7、8.0、8.1、8.2、8.3、8.4

**PHP：** 7.4、8.0、8.1、8.2、8.3、8.4

本教程将演示如何在公网服务器上一键安装 WordPress、ThinkPHP 和空站点，并展示安装后的效果。

## 机器环境

| 服务器操作系统 | Nginx 版本 | MySQL 版本 | PHP 版本 |
| -------------- | ---------- | ---------- | -------- |
| Debian 12      | 1.26       | 5.7        | 7.4      |

## 部署过程

### 一、WordPress 一键安装

#### 1. 终端执行

选择好对应的配置信息后，复制安装命令。

![选择配置](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115151129880.png)

![复制命令](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115151144975.png)

将命令复制到终端执行，等待安装完成。

![执行安装](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115151230327.png)

安装成功。

![安装成功](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115151859681.png)

#### 2. 登录面板检查

在【网站】-【PHP 项目】中可以看到已创建的站点。

![PHP项目列表](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115152040504.png)

在【软件商店】-【已安装】中可以查看到已安装的 Web 服务组件。

![已安装组件](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115152124789.png)

#### 3. 访问查看

访问提供的 `https://IP` 地址。默认使用 HTTPS 是因为系统自动为 IP 地址配置了证书，并强制开启了 HTTPS。

![WordPress安装界面](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115152351675.png)

![安装详情](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115152507430.png)

:::tip 提示
使用域名方式访问时不会自动配置证书。
:::

![域名访问](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115152802599.png)

### 二、ThinkPHP 一键部署

#### 1. 终端执行

复制安装命令后在终端执行。

![选择ThinkPHP配置](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115152901566.png)

![执行ThinkPHP安装](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115152920144.png)

安装成功。

![ThinkPHP安装成功](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115161625342.png)

#### 2. 登录面板检查

查看 PHP 项目和软件商店。

![ThinkPHP项目列表](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115162952894.png)

![ThinkPHP组件列表](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115163005948.png)

#### 3. 访问查看

![ThinkPHP访问效果](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260115163035097.png)

### 三、空站点一键部署

空站点的作用是可以一键安装服务器环境，之后只需上传代码到面板，配置好相关参数即可访问。操作方式与上述相同，选择对应的配置并复制安装命令。

![选择空站点配置](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260116152412678.png)

#### 1. 终端执行

![执行空站点安装](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260116152435312.png)

安装完成。

![空站点安装完成](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260116153036155.png)

#### 2. 登录面板检查

在网站列表中可以看到已创建的站点。

![空站点列表](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260116153146510.png)

在软件商店的已安装列表中查看组件。

![空站点组件](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260116153202304.png)

查看网站目录。

![网站目录](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260116153225349.png)

#### 3. 访问查看

![空站点访问效果](/img/practical-tutorials/install-panel-auto-deploy-website/image-20260116153256655.png)
