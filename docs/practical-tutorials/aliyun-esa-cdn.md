---
sidebar_position: 35
title: 阿里云 ESA 免费 CDN 使用教程
description: 宝塔面板（BT Panel）阿里云 ESA 免费 CDN 插件的安装与配置教程，实现网站边缘加速、全站 HTTPS 与基础安全防护，适用于中国大陆加速场景。
keywords: [宝塔面板, BT Panel, 阿里云 ESA, 免费 CDN, 网站加速, 边缘加速]
tags: [阿里云 ESA, CDN, 边缘加速, 网站加速]
---

# 阿里云 ESA 免费 CDN 使用教程

阿里云边缘安全加速（ESA）是一款基于全球 3200+ 边缘节点的智能加速与安全服务，深度融合 AI 驱动的网络调度、威胁防护与自动化运维。

宝塔面板新增阿里云免费 CDN 的接口插件，方便通过面板使用阿里云免费的 CDN 功能。本教程介绍如何通过面板申请和使用阿里云 ESA 服务。

## 安装插件

在【软件商店】中搜索【阿里云 ESA 免费 CDN】，点击安装。

![安装插件](/img/practical-tutorials/aliyun-esa-cdn/image-20260205100831097.png)

## 配置关联密钥

### 1. 打开插件设置

点击【设置】，可以看到提示需要关联密钥。

![设置提示](/img/practical-tutorials/aliyun-esa-cdn/image-20260205100924504.png)

![关联密钥](/img/practical-tutorials/aliyun-esa-cdn/image-20260205101020079.png)

### 2. 创建 AccessKey

点击【点击查看】跳转到阿里云登录页面。

![跳转阿里云](/img/practical-tutorials/aliyun-esa-cdn/image-20260205101125578.png)

登录后新建一个 AccessKey，按照提示完成创建并妥善保存。

![创建 AccessKey](/img/practical-tutorials/aliyun-esa-cdn/image-20260205101207089.png)

### 3. 配置 API

返回面板，点击【配置 API】。

![配置 API](/img/practical-tutorials/aliyun-esa-cdn/image-20260205101423512.png)

将创建的 AccessKey ID 和 AccessKey Secret 填入配置框中。

![填入密钥](/img/practical-tutorials/aliyun-esa-cdn/image-20260205101741672.png)

## 领取免费站点资格

点击【数据概览】-【领取两个免费站点】，输入【同意收集并提交信息】。

提交成功后在两个工作日内会自动到账，目前进度只能在阿里云查看。

:::tip 提示
这里领取的是额外的免费站点配额，阿里云本身已经提供了基础的免费站点数量。
:::

![领取免费站点](/img/practical-tutorials/aliyun-esa-cdn/image-20260205101815143.png)

## 添加站点

### 1. 创建站点

点击【新增站点】跳转到阿里云控制台。

![新增站点](/img/practical-tutorials/aliyun-esa-cdn/image-20260205104721187.png)

![站点配置](/img/practical-tutorials/aliyun-esa-cdn/image-20260205104741933.png)

输入您的域名。

![输入域名](/img/practical-tutorials/aliyun-esa-cdn/image-20260205104809714.png)

### 2. 选择加速地区

根据网站访客地域选择合适的加速地区。

![选择地区](/img/practical-tutorials/aliyun-esa-cdn/image-20260205104838866.png)

### 3. 选择套餐版本

选择【免费版本】并完成支付（0元）。

![选择版本](/img/practical-tutorials/aliyun-esa-cdn/image-20260205105007451.png)

![确认支付](/img/practical-tutorials/aliyun-esa-cdn/image-20260205105034414.png)

### 4. 配置域名解析

如果您的域名不在阿里云，可以点击【站点管理】-【域名】配置 DNS 记录。

![域名管理](/img/practical-tutorials/aliyun-esa-cdn/image-20260205110441275.png)

![配置记录](/img/practical-tutorials/aliyun-esa-cdn/image-20260205110522878.png)

### 5. 查看套餐信息

在【套餐管理】中可以看到免费套餐的有效期为一个月。

![套餐信息](/img/practical-tutorials/aliyun-esa-cdn/image-20260205111143237.png)

返回宝塔面板，点击【站点列表】，可以看到刚才添加的加速域名。

![站点列表](/img/practical-tutorials/aliyun-esa-cdn/image-20260205111022003.png)

## 配置加速

### 1. 管理 DNS 记录

打开【站点列表】，点击操作菜单。

![操作菜单](/img/practical-tutorials/aliyun-esa-cdn/image-20260205114607259.png)

选择【管理 DNS】-【添加记录】。

![管理 DNS](/img/practical-tutorials/aliyun-esa-cdn/image-20260205114658946.png)

添加子域名记录。

![添加记录](/img/practical-tutorials/aliyun-esa-cdn/image-20260205115510120.png)

添加完成后，需要手动到域名服务商处配置 CNAME 解析。

![CNAME 解析](/img/practical-tutorials/aliyun-esa-cdn/image-20260205170158169.png)

### 2. 配置 SSL/TLS

如果网站使用了 HTTPS，可以在此处添加证书。

![SSL 配置](/img/practical-tutorials/aliyun-esa-cdn/image-20260205165940012.png)

#### 上传证书

证书可以手动添加，也可以使用面板中已有的证书。如果需要强制使用 HTTPS，可以勾选【强制 HTTPS】选项。

![上传证书](/img/practical-tutorials/aliyun-esa-cdn/image-20260205170034261.png)

### 3. 查看数据统计

配置完成后，可以在数据概览中查看访问统计和加速效果。

![数据统计](/img/practical-tutorials/aliyun-esa-cdn/image-20260205170301919.png)

## 函数和 Pages

函数和 Pages 是边缘安全加速 ESA 产品打造的一站式全栈开发平台，通过深度集成 Git 工作流、全球边缘网络与智能构建系统，为企业及开发者提供从代码提交到全球分发的一站式部署解决方案。

宝塔面板目前仅提供跳转到阿里云控制台进行操作。

**帮助文档：** https://help.aliyun.com/document_detail/2710021.html

以下截图来自阿里云控制台：

![函数功能](/img/practical-tutorials/aliyun-esa-cdn/image-20260205170634010.png)

![Pages 功能](/img/practical-tutorials/aliyun-esa-cdn/image-20260205170821238.png)
