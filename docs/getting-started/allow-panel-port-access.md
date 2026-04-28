---
sidebar_position: 7
title: 如何放行宝塔面板端口
description: 介绍如何在阿里云、腾讯云、华为云等主流服务商控制台中放行宝塔面板（BT Panel）安装后提示的面板端口与服务端口（夨8888 / 888 / 80 / 443 / 21 / 20 / 3306）。
keywords: [宝塔面板, BT Panel, 面板端口, 安全组, 防火墙, 阿里云, 腾讯云, 华为云]
tags: [面板设置, 网络, 快速开始]
---
# 如何放行面板端口
在安装面板后，您需要放通服务器厂商的安全组或防火墙，以允许面板访问。放通面板端口后，您才能正常使用面板。

## 获取需要放行的面板端口
在安装完面板后，终端界面会提示您需要放通的面板端口，如下图所示：
![面板端口](/img/20241014111054.png)
:::tip[提示]
除面板端口外，您通常还需要放行以下端口：
- 80端口：HTTP协议端口
- 443端口：HTTPS协议端口
- 21端口：FTP协议端口
- 3306端口：MySQL协议端口（如无需外部链接数据库，可不放行）
- 8888端口：phpmyadmin协议端口（如无需外网使用该软件，可不放行）
:::

## 常用服务器厂商的放行方法
### 腾讯云
请根据服务器类型查看对应的文档：
- 轻量应用服务器：[管理实例防火墙](https://cloud.tencent.com/document/product/1207/44577)
- 云服务器：[添加安全组规则](https://cloud.tencent.com/document/product/213/39740)

如您无法对照文档进行操作，请通过以下方式获取支持：
- 在线客服：https://cloud.tencent.com/online-service
- 腾讯云开发者交流群：https://cloud.tencent.cn/developer/article/2435167
- 电话客服：4009100100 或 95716

### 阿里云
请根据服务器类型查看对应的文档：
- 云服务器：[添加安全组规则](https://help.aliyun.com/zh/ecs/user-guide/add-a-security-group-rule)
- 轻量应用服务器：[管理防火墙](https://help.aliyun.com/zh/simple-application-server/user-guide/manage-the-firewall-of-a-server)

如您无法对照文档进行操作，请通过以下方式获取支持：
- 在线客服：https://smartservice.console.aliyun.com/service/robot-chat
- 电话客服：4008013260

### 华为云
请根据服务器类型查看对应的文档：
- 云服务器：[配置安全组规则](https://support.huaweicloud.com/usermanual-ecs/zh-cn_topic_0030878383.html)
- Flexus 云服务：[配置Flexus L实例安全组规则](https://support.huaweicloud.com/usermanual-flexusl/security_admin_0004.html)

如您无法对照文档进行操作，请通过以下方式获取支持：
- 在线客服：https://console.huaweicloud.com/smartadvisor/#/
- 电话客服：4000-955-988 或950808

更多厂商待持续补充中...您可优先咨询对应厂商的客服人员。