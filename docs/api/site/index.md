---
sidebar_position: 0
title: 网站管理
description: 宝塔面板网站管理 API
---

# 网站管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::


> 路由 `POST /site` | 已验证 26 个接口

## 通用参数

| 参数 | 说明 |
|------|------|
| id | 网站 ID，通过 `/data` 查询：`action=getData&table=sites&type=-1` |
| siteName | 网站域名 |

## 接口列表

### 信息查询

- [GetPHPVersion](./GetPHPVersion.md) — PHP 版本列表
- [get_site_types](./get_site_types.md) — 网站分类
- [GetSitePHPVersion](./GetSitePHPVersion.md) — 网站 PHP 版本
- [GetIndex](./GetIndex.md) — 默认文档
- [GetDirUserINI](./GetDirUserINI.md) — 目录保护配置
- [GetRewriteList](./GetRewriteList.md) — 伪静态规则
- [GetRewriteLists](./GetRewriteLists.md) — 所有伪静态模板
- [GetLimitNet](./GetLimitNet.md) — 流量限制配置
- [GetSiteRunPath](./GetSiteRunPath.md) — 运行目录
- [GetSSL](./GetSSL.md) — SSL 证书信息
- [GetDefaultSite](./GetDefaultSite.md) — 默认站点
- [GetSiteDomains](./GetSiteDomains.md) — 域名列表
- [GetDnsApi](./GetDnsApi.md) — DNS API 提供商
- [Get301Status](./get_404_config.md) — 301 重定向状态

### SSL / HTTPS

- [SetSSL](./SetSSL.md) — 部署自定义证书
- [GetSSL](./GetSSL.md) — 证书信息
- [get_ssl_protocol](./get_ssl_protocol.md) — TLS 协议版本
- [get_https_settings](./get_https_settings.md) — HTTPS 配置
- [CloseSSLConf](./CloseSSLConf.md) — 关闭 SSL
- [CloseToHttps](./CloseToHttps.md) — HTTP→HTTPS 跳转
- [set_global_http2https](./set_global_http2https.md) — 全局 HTTPS 跳转

### 网站操作

- [SiteStop](./SiteStop.md) — 启停网站
- [SetEdate](./SetEdate.md) — 设置到期时间
- [SetLimitNet](./SetLimitNet.md) — 设置流量限制
- [SetHasPwd](./SetHasPwd.md) — 密码保护
- [GetHasPwd](./GetHasPwd.md) — 密码保护状态
- [Set301Status](./Set301Status.md) — 301 重定向
- [Get301Status](./Get301Status.md) — 301 重定向状态
- [AddDomain](./AddDomain.md) — 添加域名
- [open_cdn_ip](./open_cdn_ip.md) — CDN IP 获取

### 其他

- [get_404_config](./get_404_config.md) — 404 页面配置
