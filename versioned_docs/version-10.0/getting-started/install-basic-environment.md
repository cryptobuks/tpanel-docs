---
sidebar_position: 2
title: 在宝塔面板中安装基础环境
description: 介绍首次登录宝塔面板（BT Panel）10.0 后如何一键安装 LNMP / LAMP 等基础环境，包含 Nginx、Apache、MySQL、PHP、phpMyAdmin 等常用套件的选型与安装。
keywords: [宝塔面板, BT Panel, 10.0, LNMP, LAMP, Nginx, Apache, MySQL, PHP]
tags: [环境安装, 快速开始]
---
# 安装基础环境
本文档将为您介绍如何安装网站常用基础环境，包括Nginx/Apache/MySQL/PHP等，通常来讲首次登录面板后会弹出引导提示您安装基础环境，如您当时未安装，您也可以通过本文档指引进行安装。
## 操作步骤
1. 登录宝塔面板后，点击左侧菜单栏中的`软件商店`按钮。

2. 在软件商店中，切换到`运行环境`分类，选择对应的软件点击`安装`按钮即可安装相关软件，也可通过左上角的搜索框搜索软件名称。
![软件商店](/img/bt-install-plugin-env.png)
    :::info[说明]
    - Web 服务器：Nginx/Apache，推荐使用 Nginx。（网站必要环境）
    - 数据库：MySQL，推荐使用 MySQL。（常用环境）
    - PHP：面板提供了多个PHP版本，且多个版本可同时存在，推荐安装PHP7.4/PHP8.2。（常用环境）
    - phpMyAdmin：MySQL数据库管理工具。（常用环境）
    - Pure-Ftpd: FTP服务器，如您仅需要上传下载文件，可使用面板文件管理工具。（常用环境）
    :::

3. 以安装`Nginx`为例，点击`安装`按钮，会弹出安装对话框，点击`极速安装`按钮即可开始安装。（新手小白推荐使用极速安装）
![安装Nginx](/img/bt-install-plugin-nginx-quick.png)
