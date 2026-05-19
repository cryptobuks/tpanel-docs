---
sidebar_position: 2
title: "面板SSL"
description: 在宝塔面板（BT Panel）「设置 → 面板 SSL」使用面板自签证书或为面板绑定域名申请可信 SSL，含为系统添加自签证书信任、Windows / macOS / Linux 各系统下的安装与验证步骤。
keywords: [宝塔面板, "BT Panel", 面板配置, SSL, 面板]
tags: [面板基础设置]
---

# 面板SSL

本文将介绍宝塔面板SSL证书相关操作。

为了提高网站安全性，宝塔面板默认开启SSL证书，您也可以自行申请SSL证书。

面板默认使用的是宝塔自签证书，也可以使用自己域名的证书。
  
## 自签证书
  
宝塔自签证书但通常会被浏览器会提示该连接不安全，这是由于自签证书未被浏览器普遍信任。

![浏览器不信任自签证书](/img/self-signed-certificate.png)

所以我们需要让浏览器信任我们的自签证书。

### 设置浏览器信任自签证书

#### Windows 系统

访问宝塔面板，在设置中点击`面板SSL配置`。

![面板SSL配置](/img/panel-ssl.png)

在弹出的窗口中，点击 “下载证书”。

![下载证书](/img/download-certificate.png)

找到刚刚下载的根证书文件，双击进行安装。

![安装证书](/img/install-certificate.png)

在安装过程中，需要输入证书密码。证书密码可在 “面板 SSL 配置” 页面中获取，复制粘贴即可。

![输入证书密码](/img/input-certificate-password.png)

按照提示完成安装步骤，保持默认设置。

关闭并重新启动浏览器，再次访问宝塔面板，此时浏览器应显示安全连接。

![安全连接](/img/secure-connection.png)

#### Mac 系统

访问宝塔面板，在设置中点击`面板SSL配置`，在弹出的窗口中点击"下载证书"。找到下载的根证书文件(.crt)，双击打开钥匙串访问，将证书添加到"系统"钥匙串并信任。

![面板SSL配置](/img/panel-ssl.png)

## 其他证书

其他证书填写可参考 [SSL证书申请](/user-guide/site/php/site-config/ssl#%E8%AF%81%E4%B9%A6%E6%96%87%E4%BB%B6%E6%A0%BC%E5%BC%8F%E8%A6%81%E6%B1%82)



