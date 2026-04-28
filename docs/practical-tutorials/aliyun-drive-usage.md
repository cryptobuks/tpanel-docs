---
sidebar_position: 34
title: 阿里云盘插件使用教程
description: 介绍宝塔面板（BT Panel）阿里云盘插件的安装与使用方法，支持在面板中上传下载阿里云盘文件、将网站与数据库备份上传到阿里云盘，实现低成本云备份。
keywords: [宝塔面板, BT Panel, 阿里云盘, 网站备份, 文件管理, 云存储]
tags: [阿里云盘, 网站备份, 文件管理, 云存储]
---

# 阿里云盘插件使用教程

本教程将指导如何使用宝塔面板的阿里云盘插件，实现文件管理和自动备份功能。

## Token 获取

### 1. 登录阿里云盘

在浏览器中登录您的阿里云盘账号。

![登录阿里云盘](/img/practical-tutorials/aliyun-drive/image-20260119165121063.png)

### 2. 获取 Token

按下 **F12** 打开浏览器开发者工具，按照以下步骤操作：

1. 点击上方的【应用】标签
2. 在右侧找到【本地存储空间】并展开
3. 向下滚动找到 **Token** 项
4. 右键点击 Token 值，选择【复制值】

![复制Token](/img/practical-tutorials/aliyun-drive/image-20260119165734813.png)

## 插件配置

### 1. 安装插件

在面板【软件商店】中搜索【阿里云盘】，点击安装。

### 2. 设置 API

安装完成后打开插件，点击【设置API】。

![设置API](/img/practical-tutorials/aliyun-drive/image-20260119170100446.png)

将刚才复制的 Token 粘贴到配置框中。

![粘贴Token](/img/practical-tutorials/aliyun-drive/image-20260119170346396.png)

### 3. 配置系统路径选项

**【是否使用系统路径】配置说明：**

- **未开启：** 备份文件保存到云盘根目录

![备份到根目录](/img/practical-tutorials/aliyun-drive/image-20260119175046756.png)

- **已开启：** 备份文件保存到云盘系统目录下

![备份到系统目录](/img/practical-tutorials/aliyun-drive/image-20260119175026592.png)

## 功能使用

### 上传文件到云盘

插件支持将服务器中的文件上传到阿里云盘。

#### 操作步骤

1. 点击【上传文件】按钮

![上传文件入口](/img/practical-tutorials/aliyun-drive/image-20260119175411123.png)

2. 选择需要上传的文件，点击确定开始上传

![选择上传文件](/img/practical-tutorials/aliyun-drive/image-20260119175531555.png)

3. 在上传任务列表中查看上传进度和日志

![上传任务列表](/img/practical-tutorials/aliyun-drive/image-20260119175634058.png)

### 下载文件到服务器

插件支持将云盘中的文件下载到服务器本地。

![下载文件功能](/img/practical-tutorials/aliyun-drive/image-20260119175300918.png)

#### 查看下载进度

在【下载列表】中可以查看任务进度和结果。

![下载任务列表](/img/practical-tutorials/aliyun-drive/image-20260119180050831.png)

查看详细的任务日志。

![下载任务日志](/img/practical-tutorials/aliyun-drive/image-20260119180148076.png)

### 回收站管理

删除文件时选择【放入回收站】，可以在左侧栏的回收站中找到并进行还原。

:::warning 重要提示
不建议选择【彻底删除】，放入回收站的文件会保存 10 天，10 天后自动清理，可防止误删。
:::

![删除文件选项](/img/practical-tutorials/aliyun-drive/image-20260119180508890.png)

![回收站还原](/img/practical-tutorials/aliyun-drive/image-20260119180609020.png)

## 网站备份功能

将阿里云盘添加到面板后，网站和数据库的备份可以直接备份到阿里云盘中。

### 配置备份任务

在【计划任务】中添加备份任务，选择备份到阿里云盘。

![配置备份任务](/img/practical-tutorials/aliyun-drive/image-20260119180835361.png)

### 测试备份

任务添加后建议先手动执行一次，检查是否正常。

![手动执行备份](/img/practical-tutorials/aliyun-drive/image-20260119181028426.png)

:::tip 故障排查
如果提示目录不存在的错误，请手动到阿里云盘中创建对应的备份目录。
:::
