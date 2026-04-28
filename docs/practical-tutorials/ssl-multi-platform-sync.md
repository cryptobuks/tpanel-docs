---
sidebar_position: 31
title: SSL 部署授权同步证书到多平台
description: 使用宝塔面板（BT Panel）SSL 部署授权功能，将证书同步部署到其他宝塔面板、云 WAF、CDN 平台与雷池 WAF，实现一证多用与同步续签。
keywords: [宝塔面板, BT Panel, SSL 部署授权, 多平台同步, CDN, WAF, 雷池]
tags: [SSL证书, 多平台部署, CDN, WAF, 证书同步]
---

# SSL 证书多平台部署教程

## 功能介绍

使用场景：当给网站部署了 SSL 证书后，需要将证书同步到 CDN 平台，或者有多台面板需要同步部署证书时，可以使用 SSL 部署授权功能。

:::info 说明
目前此功能只能部署主服务器面板上已存在的证书，即只负责证书的分发部署。
:::

## 使用场景一：部署到其他宝塔面板

### 跨面板网站证书部署

**场景：** B 机器的网站需要部署通配符证书，但不需要再次登录面板操作。

![网站列表](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105165414487.png)

**前提：** 目标面板（B 机器）需要开启 API 接口。

![开启API接口](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105121419933.png)

#### 部署步骤

1. 在主面板（A 机器）上打开【SSL】-【部署授权】-【授权管理】，填写目标面板的接口信息。

:::tip 提示
如果部署失败，可以勾选"是否忽略 SSL"选项。
:::

![添加授权管理](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105164309747.png)

2. 添加完成后，点击【新增部署目标】，可选择单站点、多站点或 Docker 部署方式，输入站点名称后提交。

![新增部署目标](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105164454434.png)

3. 提交后，点击【部署】按钮，选择对应的 SSL 证书并提交。

![选择证书部署](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105164633180.png)

#### 验证结果

检查 B 机器的面板，可以看到证书已成功部署。

![证书部署成功](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105165020114.png)

## 使用场景二：同步到宝塔云 WAF

### 云 WAF 证书同步

**场景：** B 机器安装了宝塔云 WAF 用于防护，已添加了防护网站，需要同步证书。

![云WAF防护列表](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105170045552.png)

**前提：** 云 WAF 也需要开启 API 接口。

![云WAF开启API](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105170353827.png)

#### 部署步骤

1. 在主面板（A 机器）上添加云 WAF 的授权管理，填写接口地址和密钥信息。

:::tip 提示
如果部署失败，可以勾选"是否忽略 SSL"选项。
:::

![添加云WAF授权](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105170421707.png)

2. 添加后，点击【新增部署目标】，选择云 WAF 证书部署并提交。

![新增云WAF部署](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105170745492.png)

3. 提交后，点击【部署】按钮并选择证书。

![部署云WAF证书](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105170826159.png)

![确认部署](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105170915766.png)

#### 验证结果

检查云 WAF 平台，证书已成功同步。

![云WAF证书同步成功](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105170958469.png)

## 使用场景三：同步到 CDN 平台

### CDN 证书同步部署

当网站使用了 CDN 后，宝塔面板需要勾选 CDN 选项，且部署证书时也要同步到 CDN 平台，否则会显示不安全。

本教程以阿里云 CDN 为例，其他云厂商的操作方式类似。

**场景：** 宝塔面板已部署 SSL 证书，但 CDN 平台未部署，需要同步证书到 CDN。

![宝塔面板证书](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105173224641.png)

![CDN未部署证书](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105173303140.png)

**前提：** 需要创建阿里云 AccessKey。

![创建AccessKey](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105173937088.png)

#### 部署步骤

1. 在主面板（A 机器）上添加阿里云 CDN 的信息，在【SSL】-【部署授权】-【授权管理】中添加接口。

![添加CDN授权](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105174354856.png)

2. 添加完成后，点击【新增部署目标】-【部署到阿里云 CDN】，并提交。

![新增CDN部署](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105175042987.png)

3. 点击【部署】按钮并选择证书。

![部署CDN证书](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105175210518.png)

#### 验证结果

提交后查看阿里云 CDN 平台，证书已成功部署。

![CDN证书部署成功](/img/practical-tutorials/ssl-multi-platform-sync/image-20260105181039330.png)

## 使用场景四：同步到雷池 WAF

### 雷池 WAF 证书同步

**场景：** 面板更新了证书，需要同步到雷池 WAF。

![雷池WAF站点列表](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106092623111.png)

![雷池证书未同步](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106092706490.png)

**前提：** 雷池 WAF 需要开启 API Token。

![雷池开启API](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106092842208.png)

#### 部署步骤

1. 在主面板（A 机器）上添加雷池 WAF 的 API Token。

:::tip 提示
如果部署失败，可以勾选"是否忽略 SSL"选项。
:::

![添加雷池授权](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106093126895.png)

2. 保存后，点击【新增部署目标】，选择雷池 WAF。

![新增雷池部署](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106093245600.png)

![填写雷池信息](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106093307134.png)

3. 提交后，点击【部署】按钮，选择对应证书并提交。

![部署雷池证书](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106093446908.png)

#### 验证结果

从雷池 WAF 平台查看，证书已成功同步。

![雷池证书同步成功](/img/practical-tutorials/ssl-multi-platform-sync/image-20260106093803671.png)
