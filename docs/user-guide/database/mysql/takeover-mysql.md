---
sidebar_position: 4
title: "接管服务器已有 MySQL"
description: 宝塔面板（BT Panel）数据库管理模块「接管服务器已有 MySQL」操作指南。接管服务器已存在的 MySQL 到宝塔面板，实现统一管理。本文介绍操作步骤、参数说明与注意事项，帮助用户在面板中高效完成相关运维任务。
keywords: [宝塔面板, "BT Panel", 数据库, MySQL, 接管服务器已有]
tags: [MySQL, 数据库, 接管, 迁移, 接管服务器已有]
---

# 接管服务器已有 MySQL

本文介绍如何将服务器上已存在的 MySQL 数据库接管到宝塔面板，实现统一管理。

:::info 版本要求
此功能需要宝塔面板版本 **11.4** 及以上。
:::

## 适用场景

- 服务器上已安装 MySQL，希望通过宝塔面板统一管理
- 从其他管理工具迁移到宝塔面板
- 需要在宝塔面板中查看和管理现有数据库

## 操作步骤

### 1. 进入数据库管理

点击左侧菜单栏的【数据库】，进入数据库管理界面。

![数据库菜单](/img/user-guide/database/mysql/takeover/database-menu.png)

### 2. 读取本地数据库

在数据库页面顶部，点击【读取本地数据库】按钮。

![读取本地数据库](/img/user-guide/database/mysql/takeover/read-local-db.png)

### 3. 输入 MySQL Root 密码

在弹出的对话框中，输入 MySQL 的 Root 密码，然后点击【确认接入】。

![输入 Root 密码](/img/user-guide/database/mysql/takeover/enter-root-password.png)

:::warning 密码错误
若不知道 Root 密码，可通过以下方式重置：
- 停止 MySQL 服务后以安全模式启动进行重置
:::

### 4. 同步数据库到面板

接入成功后，点击【从服务器同步到面板】按钮，系统将自动读取服务器上的所有数据库并显示在面板中。

![同步数据库](/img/user-guide/database/mysql/takeover/sync-from-server.png)

现在即可在宝塔面板中看到服务器上原有的所有数据库。

## 管理已接管的 MySQL

### 使用 phpMyAdmin 管理

接管 MySQL 后，可通过 phpMyAdmin 进行管理。

#### 1. 安装 phpMyAdmin

若尚未安装，请先在【软件商店】中安装 phpMyAdmin。

#### 2. 访问 phpMyAdmin

有两种访问方式：

**方式一：通过工具访问**

点击数据库页面的【phpMyAdmin】，选择【通过面板访问】。

![phpMyAdmin 访问](/img/user-guide/database/mysql/takeover/phpmyadmin-access.png)

**方式二：直接管理数据库**

在数据库列表中，点击某个数据库右侧的【管理】按钮。

![管理数据库](/img/user-guide/database/mysql/takeover/manage-db.png)

#### 3. 查看数据库内容

在 phpMyAdmin 中，可以看到之前创建的所有表和数据。

![查看数据](/img/user-guide/database/mysql/takeover/view-data.png)

## 相关教程

- [安装 MySQL](/user-guide/database/mysql/install-mysql)
- [添加数据库](/user-guide/database/mysql/add)
