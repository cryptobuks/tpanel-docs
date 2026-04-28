---
sidebar_position: 1
title: "宝塔面板 SSL 证书申请与管理"
description: 介绍如何在宝塔面板（BT Panel）中申请、续签、上传与一键部署 SSL/HTTPS 证书，支持 Let's Encrypt、LiteSSL、阿里云 / 腾讯云 / TrustAsia 等多品牌证书，含证书同步与多平台部署。
keywords: [宝塔面板, BT Panel, SSL 证书, HTTPS, Let's Encrypt, LiteSSL, 证书部署, 证书续签]
tags: [SSL证书, HTTPS, 证书管理]
---

# 证书管理

本文将介绍证书管理的相关内容。

证书被分为了四类，分别是：商用SSL、测试证书、Let's Encrypt和其他证书，关于这些证书的介绍以及申请流程可以参考 [证书类型](/user-guide/site/php/site-config/ssl#%E8%AF%81%E4%B9%A6%E7%B1%BB%E5%9E%8B) 。

## 上传证书

1. 进入面板，点击左侧菜单栏的 **SSL**，进入证书管理页面；
   
   ![侧边栏-SSL](/img/sidebar-ssl.png)
   
2. 点击 **其他证书** 选项卡，进入证书列表页面；
   
   ![证书列表](/img/certificate-list.png)

3. 点击 **上传证书** 按钮，进入上传证书页面；
   
   ![上传证书](/img/upload-certificate.png)

4. 上传证书或填写证书内容，点击 **确定** 按钮，完成证书上传；

:::tip[提示]
支持拖拽证书文件上传，并自动识别。
:::
   
   ![上传证书](/img/upload-certificate-2.png)
