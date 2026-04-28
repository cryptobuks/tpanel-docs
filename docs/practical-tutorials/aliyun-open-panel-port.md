---
sidebar_position: 20
title: 阿里云服务器开放宝塔面板端口
description: 介绍在阿里云 ECS 与轻量应用服务器控制台中放行宝塔面板（BT Panel）面板端口与服务端口的完整步骤，含安全组规则配置与防火墙入入口设置。
keywords: [宝塔面板, BT Panel, 阿里云, ECS, 轻量应用服务器, 安全组, 面板端口]
tags: [阿里云, 安全组, 端口配置]
---

# 阿里云服务器开放面板端口
本教程介绍如何在阿里云服务器上开放宝塔面板端口，以便远程访问宝塔面板。您可根据您购买的服务器类型，选择对应的教程进行操作。
- [阿里云云服务器配置安全组教程](#阿里云云服务器配置安全组教程)
- [阿里云轻量应用服务器配置防火墙教程](#阿里云轻量应用服务器配置防火墙教程)

## 阿里云云服务器配置安全组教程
1. 登录[阿里云控制台](https://ecs.console.aliyun.com/home#/)，进入 **云服务器 ECS** 页面，点击需要配置的实例名称。
![选择实例](/img/practical-tutorials/aliyun-open-panel-port/select-ecs-instance.png)
2. 在实例详情页面，找到并点击选项卡中的 ** 安全组 **-> **管理规则**。
![管理安全组规则](/img/practical-tutorials/aliyun-open-panel-port/manage-security-group-rules.png)
3. 在安全组如方向规则页面，点击 **添加规则** 按钮。
![添加安全组规则](/img/practical-tutorials/aliyun-open-panel-port/add-security-group-rule.png)

4. 在弹出的添加规则窗口中，进行如下配置：
- **协议**：选择 **自定义 TCP**。
- **访问来源**：除非您明确知道需要限制访问来源，否则建议选择 **0.0.0.0/0**，允许所有 IP 访问。
- **端口范围**：输入宝塔面板的端口号，如您不清楚当前端口号，可 SSH 链接服务器通过命令`bt 14`或者 `cat /www/server/panel/data/port.pl` 查看。
![配置安全组规则](/img/practical-tutorials/aliyun-open-panel-port/configure-security-group-rule.png)

5. 配置完成后点击**提交**按钮，完成安全组规则添加。此时，您的阿里云云服务器已成功开放宝塔面板端口。

## 阿里云轻量应用服务器配置防火墙教程
1. 登录[阿里云控制台](https://swasnext.console.aliyun.com/servers/)，进入 **轻量应用服务器** 页面，点击需要配置的实例名称。
![选择轻量应用服务器实例](/img/practical-tutorials/aliyun-open-panel-port/select-lightsail-instance.png)
2. 在实例详情页面，找到并点击选项卡中的 **防火墙**。
![防火墙选项卡](/img/practical-tutorials/aliyun-open-panel-port/firewall-tab.png)
3. 在防火墙页面，点击 **添加规则** 按钮。
![添加防火墙规则](/img/practical-tutorials/aliyun-open-panel-port/add-firewall-rule.png)
4. 在弹出的添加规则窗口中，进行如下配置：
- **应用类型**：选择 **自定义**。
- **协议**：选择 **TCP**。
- **端口范围**：输入宝塔面板的端口号，如您不清楚当前端口号，可 SSH 链接服务器通过命令`bt 14`或者 `cat /www/server/panel/data/port.pl` 查看。
- **来源IP**：除非您明确知道需要限制访问来源，否则建议填写 **0.0.0.0/0**，允许所有 IP 访问。
![配置防火墙规则](/img/practical-tutorials/aliyun-open-panel-port/configure-firewall-rule.png)
5. 配置完成后点击**确认添加**按钮，完成防火墙规则添加。此时，您的阿里云轻量应用服务器已成功开放宝塔面板端口。