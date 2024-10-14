---
sidebar_position: 7
description: 如何在放通服务器厂商的安全组或防火墙
---
# 如何放行面板端口
在安装面板后，您需要放通服务器厂商的安全组或防火墙，以允许面板访问。放通面板端口后，您才能正常使用面板。

## 获取需要放行的面板端口
在安装完面板后，终端界面会提示您需要放通的面板端口，如下图所示：
![面板端口](/img/20241014111054.png)
:::tip[提示]
除面板端口外，您通常还需要放行以下端口：
- 80端口：HTTP协议端口
- 443端口：HTTPS协议端口
- 21端口：FTP协议端口
- 3306端口：MySQL协议端口（如无需外部链接数据库，可不放行）
- 8888端口：phpmyadmin协议端口（如无需外网使用该软件，可不放行）
:::

## 常用服务器厂商的放行方法
### 腾讯云
请根据服务器类型查看对应的文档：
- 轻量应用服务器：[管理实例防火墙](https://cloud.tencent.com/document/product/1207/44577)
- 云服务器：[添加安全组规则](https://cloud.tencent.com/document/product/213/39740)

如您无法对照文档进行操作，请通过以下方式获取支持：
- 在线客服：https://cloud.tencent.com/online-service
- 腾讯云开发者交流群：https://cloud.tencent.cn/developer/article/2435167
- 电话客服：4009100100 或 95716

### 阿里云
请根据服务器类型查看对应的文档：
- 云服务器：[添加安全组规则](https://help.aliyun.com/zh/ecs/user-guide/add-a-security-group-rule)
- 轻量应用服务器：[添加安全组规则](https://help.aliyun.com/zh/simple-application-server/user-guide/manage-the-firewall-of-a-server)