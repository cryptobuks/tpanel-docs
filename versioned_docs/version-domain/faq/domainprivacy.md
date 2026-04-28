---
sidebar_position: 7
title: "域名隐私保护 FAQ"
description: 说明 .cn 域名隐私保护需 CNNIC 开启付费服务与堆塔域名默认隐私保护机制，介绍 ICANN、欧盟 GDPR 与 Verisign 对 .com / .net 域名 WHOIS 信息的合规处理。
keywords: [域名隐私保护, .cn 隐私保护, CNNIC 隐私保护, WHOIS 隐藏信息, GDPR 域名信息]
tags: [域名 FAQ, 隐私保护]
---
# 隐私保护

本文档将为您介绍如何解决域名隐私保护相关问题，您可通过右侧目录快速选择您遇到的问题。

## .cn 域名是否支持隐私保护？

:::info
根据 CNNIC 的相关决定，`.cn` 的域名隐私保护服务已开始收费，如您有需要，请参考[开启CNNIC域名隐私保护服务](../user-guide/cnnic-privacy-protection.md)
:::  

## 宝塔注册的域名是否支持域名隐私保护？

根据 ICANN 《通用顶级域名注册数据临时政策细则（Temporary Specification for gTLD Registration Data）》和欧盟《通用数据保护条例》合规要求，域名信息（WHOIS）查询结果中将不再展示域名所有者、所有者联系邮箱等信息。鉴于上述调整，您的域名注册信息已默认得到保护。但除 `.com` / `.net` 等 Verisign 域名的 WHOIS 信息由宝塔对接的注册商直接按调整后的规则提供外，其他域名后缀的 WHOIS 信息均由相应的注册局提供，具体展示哪些信息由注册局决定，不排除注册局展示域名所有者信息的可能性。
