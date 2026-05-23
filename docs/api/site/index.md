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

> 路由 `POST /site` | 已验证 89 个接口

## 接口列表

### 网站生命周期

- [AddSite](./AddSite.md) — 创建网站
- [DeleteSite](./DeleteSite.md) — 删除网站
- [SiteStart](./SiteStart.md) — 启用网站
- [SiteStop](./SiteStop.md) — 停用网站
- [SetEdate](./SetEdate.md) — 设置到期时间
- [set_site_etime_multiple](./set_site_etime_multiple.md) — 批量设置到期
- [site_rname](./site_rname.md) — 修改备注名
- [ToBackup](./ToBackup.md) — 备份网站
- [export_sites_to_csv](./export_sites_to_csv.md) — 导出 CSV

### 信息查询

- [GetPHPVersion](./GetPHPVersion.md) — PHP 版本列表
- [get_site_types](./get_site_types.md) — 网站分类
- [GetSitePHPVersion](./GetSitePHPVersion.md) — 网站 PHP 版本
- [GetIndex](./GetIndex.md) — 默认文档
- [GetDirUserINI](./GetDirUserINI.md) — 目录保护配置
- [get_dir_auth](./get_dir_auth.md) — 目录密码保护
- [GetDirBinding](./GetDirBinding.md) — 子目录绑定
- [GetRewriteList](./GetRewriteList.md) — 伪静态规则
- [GetRewriteLists](./GetRewriteLists.md) — 所有伪静态模板
- [GetLimitNet](./GetLimitNet.md) — 流量限制
- [GetSiteRunPath](./GetSiteRunPath.md) — 运行目录
- [GetSiteDomains](./GetSiteDomains.md) — 域名列表
- [get_domains](./get_domains.md) — 域名列表(数组)
- [GetDefaultSite](./GetDefaultSite.md) — 默认站点
- [GetDnsApi](./GetDnsApi.md) — DNS API 提供商
- [GetSiteLogs](./GetSiteLogs.md) — 网站日志
- [get_site_errlog](./get_site_errlog.md) — 错误日志
- [get_sites_log_path](./get_sites_log_path.md) — 日志路径
- [get_Scan](./get_Scan.md) — 漏洞扫描结果
- [list](./list.md) — 扫描缓存
- [get_cdn_ip_settings](./get_cdn_ip_settings.md) — CDN IP 配置
- [get_cron_scanin_info](./get_cron_scanin_info.md) — 扫描定时任务
- [get_generated_flow_info](./get_generated_flow_info.md) — 流量统计
- [get_free_total_status](./get_free_total_status.md) — 免费流量状态
- [get_https_mode](./get_https_mode.md) — HTTPS 模式
- [get_view_title_content](./get_view_title_content.md) — 推广横幅
- [get_security_headers](./get_security_headers.md) — 安全头配置
- [check_total_install_info](./check_total_install_info.md) — 监控报表状态
- [get_restart_task](./get_restart_task.md) — 守护任务状态
- [get_sites_ftp](./get_sites_ftp.md) — FTP 关联
- [GetRedirectList](./GetRedirectList.md) — 重定向列表

### SSL / HTTPS

- [SetSSL](./SetSSL.md) — 部署自定义证书
- [SetSSLConf](./SetSSLConf.md) — 开启 SSL
- [GetSSL](./GetSSL.md) — 证书信息
- [get_ssl_protocol](./get_ssl_protocol.md) — TLS 协议版本
- [set_ssl_protocol](./set_ssl_protocol.md) — 设置 TLS 协议
- [get_https_settings](./get_https_settings.md) — HTTPS 配置
- [CloseSSLConf](./CloseSSLConf.md) — 关闭 SSL
- [CloseToHttps](./CloseToHttps.md) — HTTP→HTTPS 跳转
- [HttpToHttps](./HttpToHttps.md) — HTTP→HTTPS 跳转(开启)
- [set_global_http2https](./set_global_http2https.md) — 全局 HTTPS
- [set_https_mode](./set_https_mode.md) — 设置 HTTPS 模式
- [set_site_ignore_https_mode](./set_site_ignore_https_mode.md) — 忽略全局 HTTPS

### 反向代理

- [CreateProxy](./CreateProxy.md) — 创建反向代理
- [GetProxyList](./GetProxyList.md) — 代理列表
- [ModifyProxy](./ModifyProxy.md) — 修改代理

### 重定向

- [CreateRedirect](./CreateRedirect.md) — 创建重定向
- [ModifyRedirect](./ModifyRedirect.md) — 修改重定向
- [DeleteRedirect](./DeleteRedirect.md) — 删除重定向
- [Set301Status](./Set301Status.md) — 301 重定向
- [Get301Status](./Get301Status.md) — 301 状态

### 配置操作

- [SetPHPVersion](./SetPHPVersion.md) — 切换 PHP 版本
- [SetLimitNet](./SetLimitNet.md) — 设置流量限制
- [SetHasPwd](./SetHasPwd.md) — 密码保护
- [GetHasPwd](./GetHasPwd.md) — 密码保护状态
- [CloseHasPwd](./CloseHasPwd.md) — 关闭密码保护
- [SetRewriteTel](./SetRewriteTel.md) — 保存伪静态模板
- [SetRewriteLists](./SetRewriteLists.md) — 批量伪静态
- [AddDomain](./AddDomain.md) — 添加域名
- [open_cdn_ip](./open_cdn_ip.md) — CDN IP 获取
- [get_404_config](./get_404_config.md) — 404 页面配置
- [set_404_config](./set_404_config.md) — 设置 404
- [logsOpen](./logsOpen.md) — 网站日志
- [create_flow_rule](./create_flow_rule.md) — 流量规则
- [create_default_conf](./create_default_conf.md) — 默认配置
- [set_create_default_conf](./set_create_default_conf.md) — 设置默认配置
- [set_sites_ftp](./set_sites_ftp.md) — 关联 FTP
- [set_sites_log_path](./set_sites_log_path.md) — 设置日志路径
- [set_ignore_view_domain_title](./set_ignore_view_domain_title.md) — 忽略推广
- [set_free_total_status](./set_free_total_status.md) — 免费流量开关
- [set_cron_scanin_info](./set_cron_scanin_info.md) — 扫描定时任务
- [set_security_headers](./set_security_headers.md) — 安全头
- [CloseTomcat](./CloseTomcat.md) — 关闭 Tomcat
- [apacheAddPort](./apacheAddPort.md) — Apache 端口
- [webserverprep](./webserverprep.md) — Web 环境预检查

### 批量操作

- [multiple_basedir](./multiple_basedir.md) — 批量防跨站
- [multiple_limit_net](./multiple_limit_net.md) — 批量流量限制
- [set_dns_domains](./set_dns_domains.md) — 批量 DNS
- [test_domains_api](./test_domains_api.md) — 测试 DNS API

### 任务

- [set_restart_task](./set_restart_task.md) — Web 守护任务
