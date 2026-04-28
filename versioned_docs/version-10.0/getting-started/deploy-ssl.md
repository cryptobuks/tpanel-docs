---
sidebar_position: 4
title: 在宝塔面板中为站点部署 SSL 证书
description: 介绍如何在宝塔面板（BT Panel）10.0 中为站点申请并部署 SSL 证书（含 Let's Encrypt 免费证书与付费证书），实现网站 HTTPS 加密访问与自动续期。
keywords: [宝塔面板, BT Panel, SSL 证书, HTTPS, Let's Encrypt, 证书部署]
tags: [SSL, 安全, 快速开始]
---
# 部署 SSL 证书
SSL 证书是用于加密网站数据传输的加密证书，它能够保证网站数据传输的安全性，防止数据被窃取或篡改。宝塔面板支持为站点部署 SSL 证书，您可以通过`站点设置`中的`SSL 证书`功能来为站点部署 SSL 证书。

## 操作步骤
1. 登录宝塔面板后，点击面板左侧菜单栏的`网站`按钮，进入站点管理页面，并点击需要部署证书的`网站名`。
![网站](/img/lts-web-list-ssl.png)

2. 在弹出窗口中，点击`SSL`，进入 SSL 证书设置页面。
![SSL 证书](/img/lts-web-ssl.png)

    :::info[说明]
    - 当前证书：如您已经申请了 SSL 证书，点击`当前证书`，将对应的密钥(KEY)和证书(PEM格式)粘贴到对应的位置即可。
    - 商用SSL证书：如您需要在宝塔面板申请并部署正式的 SSL 证书，请选择此选项。
    - 测试证书：如您需要测试使用，可选择`测试证书`或`Let's Encrypt`
    - 证书夹：可在证书夹内选择已有的证书完成部署
    :::

3. 本文以已经申请了 SSL 证书为例，点击`当前证书`，将在证书厂商下载到的证书文件用编辑器打开后粘贴到对应的位置，并点击`保存并启用证书`。
![当前证书](/img/lts-web-ssl-current.png)

    :::tip[提示]
    部分厂商提供了对应教程，可参考：
    - [腾讯云宝塔面板 SSL 证书安装部署](https://cloud.tencent.com/document/product/400/50874)
    - [在宝塔面板部署阿里云 SSL 证书](https://help.aliyun.com/zh/ssl-certificate/user-guide/install-a-certificate-on-bt-panel)
    :::

4. 看到如下界面，即表示证书部署成功。
![证书部署成功](/img/lts-web-ssl-success.png)
:::info[说明]
- 证书部署成功后，您可以在`SSL`页面查看证书信息。
- 强制HTTPS：开启后，将强制用户访问网站时使用 HTTPS 协议。
- 到期提醒：开启后，将在证书到期前提醒用户更换证书。
:::

## 视频教程
我们录制了部署商用 SSL 证书的教程，您可以观看视频了解如何部署正式的商用 SSL 正式
<iframe src="//player.bilibili.com/player.html?isOutside=true&aid=113173076183992&bvid=BV17ytBevEeB&cid=25941706044&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe>