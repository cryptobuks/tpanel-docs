---
sidebar_position: 6
title: 腾讯云 EdgeOne 插件使用教程
description: 使用宝塔面板（BT Panel）腾讯云 EdgeOne 插件快速接入腾讯云边缘网络，为网站提供全球 CDN 加速、DDoS 防护与 Web 应用防火墙能力。
keywords: [宝塔面板, BT Panel, 腾讯云 EdgeOne, CDN, DDoS 防护, WAF, 边缘云]
tags: [EdgeOne, 腾讯云, CDN, 安全防护]
---

# 使用腾讯云 EdgeOne 插件

腾讯云 EdgeOne 是一款集边缘加速、安全防护、流量调度于一体的边缘云服务平台。通过宝塔面板的 EdgeOne 插件，您可以快速接入腾讯云边缘网络，为您的网站提供全球加速和安全防护能力。

## 插件安装

1. 登录宝塔面板，点击进入 **软件商店**
![软件商店入口](/img/practical-tutorials/edgeone/software-store-entry.png)

2. 在搜索框中，搜索"EdgeOne"
![搜索 EdgeOne](/img/practical-tutorials/edgeone/search-edgeone.png)

3. 点击 **安装** 并等待安装完成
![安装 EdgeOne](/img/practical-tutorials/edgeone/install-edgeone.png)

## API 密钥配置

使用 EdgeOne 插件前，需要先获取并在插件中配置腾讯云 API 密钥：

### 获取 API 密钥

1. 登录 [腾讯云控制台-访问密钥](https://console.cloud.tencent.com/cam/capi)
2. 创建密钥或查看现有的密钥信息
![访问密钥管理](/img/practical-tutorials/edgeone/access-key-management.png)
3. 获取 **APPID**、**SecretId** 和 **SecretKey**
![获取密钥信息](/img/practical-tutorials/edgeone/access-key-info.png)
:::warning 注意
- 请妥善保管您的密钥信息，避免泄露，且密钥仅在创建时展示一次，请妥善保存。
- APPID可在完成密钥创建后，在访问密钥管理页面查看。
- 密钥不要随意分享给他人，截图中所展示的密钥已销毁。
:::

### 在插件中配置密钥

1. 打开 EdgeOne 插件
![打开 EdgeOne 插件](/img/practical-tutorials/edgeone/open-edgeone-plugin.png)
2. 首次进入会提示您关联腾讯云 API 密钥。
![API 密钥配置提示](/img/practical-tutorials/edgeone/api-key-prompt.png)
3. 填入以下信息，并保存：
   - **APPID**：腾讯云密钥 APPID
   - **secretId**：腾讯云密钥 secretId
   - **secretKey**：腾讯云密钥 secretKey
![API 密钥配置表单](/img/practical-tutorials/edgeone/api-key-form.png)


## 常用功能说明

### 数据概览
在 EdgeOne 插件首页，您可以查看站点的流量统计、总请求数、带宽峰值等数据概览，帮助您了解站点的运行状况。
![数据概览](/img/practical-tutorials/edgeone/data-overview.png)

### 站点列表
1. 在站点列表页面，您可以查看已接入 EdgeOne 的站点列表，进行站点的配置和删除管理。
![站点列表](/img/practical-tutorials/edgeone/site-list.png)
2. 点击加速按钮，可配置全局站点设置。
![站点加速配置](/img/practical-tutorials/edgeone/site-acceleration-config.png)

### 域名管理
1. 在域名管理页面，您可以添加和管理接入 EdgeOne 站点所属的具体域名、包括HTTPS、源站配置等。
![域名管理](/img/practical-tutorials/edgeone/domain-management.png)
2. 点击添加域名按钮，可以快速添加加速域名并保存。
![添加域名](/img/practical-tutorials/edgeone/add-domain.png)

### 缓存处理
在缓存处理页面，您可以配置缓存规则、刷新缓存等操作，提升站点的访问速度。
![缓存处理](/img/practical-tutorials/edgeone/cache-management.png)