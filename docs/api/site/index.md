---
sidebar_position: 0
title: 网站管理
description: 宝塔面板网站管理 API — 网站创建、SSL/HTTPS 配置、域名绑定与流量管理
keywords: [宝塔面板, API, 网站管理, SSL, HTTPS, 域名, BT Panel]
---

# 网站管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /site` | 已验证 37 个接口

## 接口列表

### 网站生命周期

- [AddSite](./AddSite.md) — 创建网站
- [DeleteSite](./DeleteSite.md) — 删除网站
- [SiteStop](./SiteStop.md) — 启停网站
- [SetEdate](./SetEdate.md) — 设置到期时间
- [ToBackup](./ToBackup.md) — 备份网站

### 信息查询

- [GetPHPVersion](./GetPHPVersion.md) — PHP 版本列表
- [get_site_types](./get_site_types.md) — 网站分类
- [GetSitePHPVersion](./GetSitePHPVersion.md) — 网站 PHP 版本
- [GetIndex](./GetIndex.md) — 默认文档
- [GetDirUserINI](./GetDirUserINI.md) — 目录保护配置
- [GetDirBinding](./GetDirBinding.md) — 子目录绑定
- [GetRewriteList](./GetRewriteList.md) — 伪静态规则
- [GetRewriteLists](./GetRewriteLists.md) — 所有伪静态模板
- [GetLimitNet](./GetLimitNet.md) — 流量限制
- [GetSiteRunPath](./GetSiteRunPath.md) — 运行目录
- [GetSiteDomains](./GetSiteDomains.md) — 域名列表
- [get_domains](./get_domains.md) — 域名列表(数组)
- [GetDefaultSite](./GetDefaultSite.md) — 默认站点
- [GetDnsApi](./GetDnsApi.md) — DNS API 提供商

### SSL / HTTPS

- [SetSSL](./SetSSL.md) — 部署自定义证书
- [GetSSL](./GetSSL.md) — 证书信息
- [get_ssl_protocol](./get_ssl_protocol.md) — TLS 协议版本
- [get_https_settings](./get_https_settings.md) — HTTPS 配置
- [CloseSSLConf](./CloseSSLConf.md) — 关闭 SSL
- [CloseToHttps](./CloseToHttps.md) — HTTP→HTTPS 跳转
- [set_global_http2https](./set_global_http2https.md) — 全局 HTTPS

### 配置操作

- [SetLimitNet](./SetLimitNet.md) — 设置流量限制
- [SetHasPwd](./SetHasPwd.md) — 密码保护
- [GetHasPwd](./GetHasPwd.md) — 密码保护状态
- [Set301Status](./Set301Status.md) — 301 重定向
- [Get301Status](./Get301Status.md) — 301 重定向状态
- [AddDomain](./AddDomain.md) — 添加域名
- [open_cdn_ip](./open_cdn_ip.md) — CDN IP 获取
- [get_404_config](./get_404_config.md) — 404 页面配置
- [logsOpen](./logsOpen.md) — 网站日志
- [create_flow_rule](./create_flow_rule.md) — 流量规则
- [webserverprep](./webserverprep.md) — Web 环境预检查
