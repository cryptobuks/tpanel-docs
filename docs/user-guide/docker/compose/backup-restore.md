---
sidebar_position: 1
title: "Docker 容器编排备份与还原"
description: 宝塔面板 Docker Compose 容器编排备份与跨服务器迁移教程，以 WordPress + MySQL 为例演示从 CentOS 备份、下载还原点并在 Debian 12 上传还原的完整流程。
keywords: [Docker 容器编排备份, docker compose 迁移, 跨服务器容器还原, WordPress MySQL 备份, CentOS 迁移 Debian]
tags: [Docker, 容器编排, 备份还原, 跨服务器迁移]
---

# Docker 容器编排备份与还原

本文介绍如何在宝塔面板中对 Docker 容器编排进行备份和还原操作，实现跨服务器迁移。

## 适用场景

- 跨服务器迁移容器编排
- 备份重要的容器编排配置
- 快速复制容器编排到其他服务器
- 灾难恢复和数据保护

## 示例说明

本教程以 WordPress + MySQL 为例，演示从 CentOS 系统备份，还原到 Debian 12 系统的完整流程。

## 操作步骤

### 一、备份容器编排

#### 1. 进入容器编排页面

点击左侧菜单栏的【Docker】→【容器编排】。

![容器编排列表](/img/user-guide/docker/compose/backup-restore/compose-list.png)

可以看到当前正在运行的 WordPress 和 MySQL 容器编排。

#### 2. 点击备份按钮

在需要备份的容器编排右侧，点击【备份】按钮。

![备份按钮](/img/user-guide/docker/compose/backup-restore/backup-button.png)

#### 3. 创建备份

在弹出的备份窗口中，点击【点击备份】创建新的备份。

![创建备份](/img/user-guide/docker/compose/backup-restore/create-backup.png)

#### 4. 下载备份文件

备份创建完成后，选择要还原的备份点，点击【下载】按钮，将备份文件保存到本地。

![下载备份](/img/user-guide/docker/compose/backup-restore/download-backup.png)

:::tip 提示
MySQL 容器编排的备份操作步骤相同，请按同样方式操作。
:::

### 二、还原容器编排

#### 1. 进入目标服务器

登录需要还原容器编排的目标服务器（本例中为 Debian 12 系统）。

进入【Docker】→【容器编排】页面，点击【添加容器编排】。

![添加容器编排](/img/user-guide/docker/compose/backup-restore/add-compose.png)

#### 2. 选择从备份创建

在创建方式中选择【从备份创建】，然后点击【上传备份】。

![从备份创建](/img/user-guide/docker/compose/backup-restore/from-backup.png)

#### 3. 上传备份文件

点击【上传文件】，选择之前下载到本地的备份文件，然后点击【开始上传】。

![上传备份文件](/img/user-guide/docker/compose/backup-restore/upload-backup.png)

#### 4. 创建容器编排

等待文件上传完成后，点击【创建】按钮。

![创建容器编排](/img/user-guide/docker/compose/backup-restore/create-compose.png)

#### 5. 确认创建

在弹出的确认窗口中，点击【确认创建】。

![确认创建](/img/user-guide/docker/compose/backup-restore/confirm-create.png)

:::info 说明
MySQL 容器编排也使用相同的还原步骤进行操作。
:::

### 三、验证还原结果

#### 1. 查看容器编排列表

还原完成后，可以在容器编排列表中看到刚刚还原的 WordPress 和 MySQL。

![还原完成](/img/user-guide/docker/compose/backup-restore/restore-complete.png)

#### 2. 访问测试

进入【Docker】→【容器】页面，找到 WordPress 容器，点击访问按钮。

![容器访问](/img/user-guide/docker/compose/backup-restore/container-access.png)

#### 3. 验证数据完整性

访问 WordPress 网站，确认数据已成功还原。

![WordPress 测试](/img/user-guide/docker/compose/backup-restore/wordpress-test.png)

:::warning 域名解析
若 WordPress 使用域名访问，需要提前将域名解析到还原后的服务器 IP 地址。
:::
