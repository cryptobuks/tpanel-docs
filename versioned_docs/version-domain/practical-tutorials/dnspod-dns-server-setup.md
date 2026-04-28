---
sidebar_position: 1
title: 域名解析服务器修改到 DNSPod
description: 宝塔面板（BT Panel）实战教程模块「域名解析服务器修改到腾讯云 DNSPod」操作指南。详细介绍如何将域名的DNS解析服务器从当前堡塔默认DNS修改为DNSPod，包括操作步骤、注意事项和生效时间。本文介绍操作步骤、参数说明与注意事项，帮助用户在面板中高效完成相关运维任务。
keywords: [域名解析, DNSPod, DNS服务器, 域名管理, 宝塔域名, 宝塔面板, "BT Panel", 实战教程]
tags: [实战教程, DNSPod]
---

# 域名解析服务器修改到腾讯云 DNSPod

本文将详细介绍如何将您的域名DNS解析服务器从当前堡塔域名注册默认 DNS 修改为腾讯云 DNSPod，以便使用 DNSPod 提供的专业DNS解析服务。DNSPod 作为腾讯云旗下的专业 DNS 解析服务商，提供稳定、快速、安全的域名解析服务。

## 前提条件

### 基本要求

- 域名状态正常，无锁定或冻结状态
- 已注册腾讯云账号，若无账号，请前往 [腾讯云官网](https://cloud.tencent.com/login) 注册

## 操作步骤

### 第一步：添加域名到 DNSPod

1. 登录[腾讯云 DNSPod 控制台](https://console.cloud.tencent.com/cns)后，点击"添加域名"
   ![添加域名](/img/dnspod-add-domain.png)

2. 输入您要托管的域名，点击"确定"
   ![输入域名](/img/dnspod-input-domain.png)


### 第二步：获取 DNSPod DNS 服务器地址

添加域名后，DNSPod会分配专用的DNS服务器地址：

```
# 仅供参考，请以实际为准
zoe.dnspod.net
cornelia.dnspod.net
```

![DNS服务器地址](/img/dnspod-dns-servers.png)

:::info 说明
不同用户可能分配到不同的DNS服务器地址，请以您账号中显示的为准。
:::

### 第三步：配置DNS解析记录（可选）

在修改DNS服务器前，如您已经在堡塔添加了域名解析记录，请先将这些记录手动添加到 DNSPod 中，确保解析记录一致，避免网站或服务中断。

### 第四步：修改域名 DNS 服务器


1. 登录 [堡塔域名管理](https://www.bt.cn/domain/domain/list)
2. 找到要修改的域名，点击"管理"
   ![域名管理](/img/bt-domain-management.png)

3. 在域名管理页面，点击"修改 DNS 服务器"
   ![DNS管理](/img/bt-dns-management.png)

4. 将DNS服务器修改为DNSPod分配的地址（请以实际分配的地址为准，此处仅作演示）：
   ```
   zoe.dnspod.net
   cornelia.dnspod.net
   ```
   ![修改DNS服务器](/img/bt-modify-dns-servers.png)

5. 点击"确定"保存修改

:::info 说明
- DNS服务器修改后，全球 DNS 系统需要一定时间来更新新的解析信息，这个过程称为 DNS 传播。通常情况下，DNS传播时间为几分钟到 72 小时不等，具体时间取决于各地 ISP 的缓存刷新频率。
- 在 DNS 传播完成前，部分用户可能仍然访问到旧的 DNS 服务器，如果您在修改后 72 小时内修改记录请同时在堡塔域名后台和 DNSPod 后台进行修改。
:::

### 第五步：验证 DNS 服务器修改是否生效
修改完成约半小时后，您可以返回腾讯云 DNSPod 控制台，查看域名状态是否显示为“正常”。
![DNS状态](/img/dnspod-domain-status.png)