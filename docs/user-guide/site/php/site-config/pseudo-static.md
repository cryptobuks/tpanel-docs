---
sidebar_position: 6
title: "站点伪静态规则配置"
description: 宝塔面板提供 WordPress、ThinkPHP、Laravel、Discuz 等预置伪静态规则，同时支持 Apache/Nginx 自定义伪静态编辑，优化 SEO 与 URL 友好性。
keywords: [Nginx 伪静态, WordPress 伪静态, ThinkPHP 伪静态, URL rewrite 规则, 宝塔面板伪静态]
tags: [站点配置, 伪静态]
---
# 伪静态

本文将介绍如何配置伪静态。

宝塔面板支持伪静态配置，伪静态配置支持 Apache、Nginx 等 web 服务器。

## 操作步骤

1. 登录宝塔面板。点击左侧导航栏的`网站`，进入网站列表页面。

2. 选择需要管理域名的站点，点击对应站点的域名
   
   ![选择站点](/img/select-site.png)

3. 在弹出的窗口中，点击左侧导航栏的`伪静态`，进入伪静态配置页面。
   
   ![伪静态](/img/pseudo-static.png)
   
:::info[说明]
   - 宝塔面板提供了部分预制的伪静态规则，可根据需要选择。
   - 您可以对伪静态规则进行编辑，也可以添加自定义伪静态规则。
   - 若设置伪静态后，网站无法正常访问，请尝试清除。
:::