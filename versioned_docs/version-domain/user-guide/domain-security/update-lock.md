---
sidebar_position: 1
title: "设置域名禁止更新锁（clientUpdateProhibited）"
description: 开启 clientUpdateProhibited 锁后，域名联系人信息、DNS 服务器设置、状态变更等信息均不可被修改，适用于防止账号被盗后 DNS 被篡改场景。
keywords: [禁止更新锁, clientUpdateProhibited, 域名防篡改, 域名信息锁定, 堆塔更新锁]
tags: [域名安全, 更新锁]
---

# 设置禁止更新锁

## 操作背景

本文将帮助您了解如何开启或关闭 “禁止更新锁” 功能。

:::info 功能说明
禁止更新锁（clientUpdateProhibited）可以防止域名信息被恶意修改，包括：
- 域名联系人信息
- DNS服务器设置
- 域名状态变更
- 其他域名相关信息
:::

## 前提条件

- 已登录宝塔域名管理控制台
- 域名处于正常状态（非争议、非冻结状态）

## 操作步骤

### 开启禁止更新锁

1. 登录[堡塔域名管理后台](https://www.bt.cn/domain/domain/list)，进入"域名列表"页面

2. 在域名列表中，找到需要开启禁止更新锁的域名，点击"管理"按钮

   ![域名列表管理](/img/domain-security-manage.png)

3. 在域名详情页面，选择"域名安全"选项卡，进入域名安全页面

   ![域名安全页面](/img/domain-security-tab.png)

4. 在域名安全页面中，找到"禁止更新锁"设置项，点击开关按钮开启

   ![开启禁止更新锁](/img/enable-update-lock.png)

   :::warning 重要提醒
   开启禁止更新锁后，您将无法修改域名相关信息，如需修改请先关闭此功能。
   :::

5. 系统会显示开启成功的提示，禁止转移锁即时生效

### 关闭禁止更新锁

如需修改域名信息，可以临时关闭禁止更新锁：

1. 按照上述步骤进入域名安全页面

2. 在"禁止更新锁"设置项中，点击开关按钮关闭

   ![关闭禁止更新锁](/img/disable-update-lock.png)

3. 完成域名信息修改后，建议立即重新开启禁止更新锁

## 状态查看

### 在域名列表查看

在“域名详情”页面，可以在域名状态列看到相关保护状态。

### 在WHOIS信息查看

开启禁止更新锁后，在域名WHOIS查询结果中会显示：
```
Domain Status: clientUpdateProhibited
```

## 联系客服

如在使用过程中遇到问题，请联系宝塔客服：

- **微信客服**：访问 https://www.bt.cn/new/wechat_customer

## 相关文档

- [设置禁止转移锁](./transfer-lock.md)
- [CNNIC域名隐私保护](../cnnic-privacy-protection.md)
- [域名状态相关](../../faq/domain-status.md)

:::tip 安全建议
建议所有域名在注册完成后立即开启禁止更新锁和禁止转移锁，为域名提供基础的安全保护。对于重要的商业域名，还可以考虑开启注册局安全锁等高级保护功能。
:::