---
sidebar_position: 1
title: 快速安装宝塔面板（BT Panel）
description: 宝塔面板（BT Panel）10.0 Linux 版一键安装教程，适用于 CentOS、Ubuntu、Debian、AlmaLinux、RockyLinux 等主流发行版，完成后获得 8888 端口的 Web 可视化运维管理面板。
keywords: [宝塔面板, BT Panel, 10.0, 安装, Linux, 一键安装]
tags: [安装, 快速开始]
---
# 安装面板
## 操作场景
本文将指导您如何在服务器上部署宝塔面板，本文以 Linux 服务器为例。

## 前提条件
- 服务器上未安装任何 Web 环境，为纯净系统。
- 服务器可以正常连接互联网。

## 操作步骤
1. 使用 `SSH` 登录服务器，您可使用[堡塔多机管理](https://www.bt.cn/new/product_pc.html)工具进行连接
![连接服务器](/img/bt-ssh.png)
添加完成后双击已添加的机器登录：
![打开连接](/img/bt-ssh-add.png)

2. 登陆完成后，复制并粘贴下面的面板的安装命令并回车执行

    :::info[说明]
    稳定版10.0公测版安装命令：
    ```bash
    if [ -f /usr/bin/curl ];then curl -sSO https://download.bt.cn/install/installStable.sh;else wget -O installStable.sh https://download.bt.cn/install/installStable.sh;fi;bash installStable.sh ed8484bec
    ```
    稳定版 9.0 安装命令：
    ```bash
    url=https://download.bt.cn/install/install_lts.sh;if [ -f /usr/bin/curl ];then curl -sSO $url;else wget -O install_lts.sh $url;fi;bash install_lts.sh ed8484bec
    ```
    - 稳定版：推荐公司、企事业单位及生产环境使用，特别注重安全和稳定性，只修BUG，不加新功能
    :::
    ![粘贴宝塔面板安装命令后回车执行示例](/img/bt-install.png)

3. 安装程序执行后将会提示`Do you want to install Bt-Panel to the /www directory now?(y/n)`，输入`y`回车确认，等待面板自动安装完成
4. 安装完成后，终端将会提示相关登录信息，如下图所示
![登录信息](/img/bt-install-success.png)
5. 通过浏览器访问面板，即可登录面板
![面板登录](/img/bt-login.png)
登录过程中，您可能会看到以下提示，点击`高级`，然后选择`继续前往`即可
![登录面板](/img/bt-login-advanced.png)
    :::warning[说明]
    - 登陆面板前请先确保服务器厂商提供的安全组或防火墙已正常放通提示的端口。
    :::
6. 登录成功后，您将会看到如下界面
- 用户协议：请仔细阅读用户协议，点击`我已阅读并同意`，然后点击`进入面板`即可
![用户协议](/img/bt-user-agreement.png)
- 绑定宝塔官网账号：输入宝塔官网账号和密码，点击`登录`即可，如您尚未注册宝塔官网账号，请先注册账号
![绑定宝塔官网账号](/img/bt-bind-account.png)
7. 进入面板后，将会提示您安装基础环境，推荐选择`LNMP`，您也可以跳过此步骤后期在`软件商店`中自行安装
![安装基础套件](/img/bt-install-plugin-lnmp.png)
8. 您可前往`设置`中修改默认的面板`账号`和`密码`
![修改面板账号](/img/bt-change-username.png)
9. 至此，宝塔面板已成功安装