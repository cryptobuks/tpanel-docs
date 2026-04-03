---
sidebar_position: 8
description: CNNIC域名隐私保护 - 保护.cn和.中国域名的WHOIS查询信息隐私
---

# 开启CNNIC域名隐私保护服务

:::danger 注意
接 CNNIC 通知，CNNIC 将于2026年4月10日00:00:00（UTC+8）起，将 CNNIC 域名隐私保护服务调整为免费服务，为应对服务调整，调整前暂时停止售卖 CNNIC 域名隐私保护服务，已购买的用户服务不受影响，后续调整结束后将恢复开启入口，敬请关注。
:::

## 操作场景

为保护个人隐私信息，CNNIC（中国互联网络信息中心）为其管理的“.cn”域名提供了域名隐私保护服务。通过注册商开通该服务后，用户域名注册信息将不在WHOIS查询结果中显示。本文将为您介绍如何购买和开通CNNIC域名隐私保护服务。

:::info 适用范围
- 仅支持".cn"和".中国"域名后缀
- 域名必须已完成实名认证
- 域名处于正常状态（非锁定、非争议状态）
:::

## 服务介绍

### 保护内容

开启CNNIC隐私保护服务后，以下信息将在WHOIS查询中被隐藏：

- 域名所有者姓名/机构名称
- 联系邮箱

## 购前须知

### 重要说明
- **绑定购买**：CNNIC隐私保护服务是域名增值服务，必须与指定的域名资源绑定，无法单独购买
- **服务年限**：可一次性购买多年，最长不超过10年，服务年限单独计算，不以域名到期时间为准
- **续费规则**：续费可支持一次性购买多年，续费时剩余时间不超过10年
- **转移保护**：域名转移、过户均不影响隐私保护正常使用
- **退费政策**：该功能为即时服务，一旦开通成功，则不予退费

:::warning 注意事项
- 用户主动删除域名或主动提前取消CNNIC域名隐私保护服务的，已缴纳服务费用不予退费
- 用户主动提前取消隐私保护服务后，若需重新开启隐私保护服务，则需要重新购买
:::

## 购买方式

对于已注册并完成实名认证的.cn或.中国域名：

1. 登录[堡塔域名管理后台](https://www.bt.cn/domain/dashboard)
2. 进入"域名列表"页面
![域名列表页面](/img/domain-list-page.png)
3. 找到需要购买隐私保护的域名，点击"管理"
![域名详情页面](/img/cnnic-privacy-protection-domain-list.png)
4. 在域名基本信息页面，点击`.CN/.中国专属域名隐私保护`
![域名详情页面](/img/cnnic-privacy-protection-domain-detail.png)
5. 选择购买年限和填写联系邮箱（可选）
    :::info 说明
    - 联系邮箱会被展示在WHOIS查询结果中，如您不需要展示，请留空
    :::
    ![购买隐私保护服务](/img/cnnic-privacy-protection-purchase.png)
6. 确认订单信息并完成支付
![确认订单信息](/img/cnnic-privacy-protection-order-confirm.png)

## 隐私保护管理

### 查看服务状态

在域名详情页面的，可以查看：

- 隐私保护服务状态（已开启/未开启）
- 服务到期时间
![查看服务状态](/img/cnnic-privacy-protection-status.png)

### 续费隐私保护服务

1. 进入域名详情页面
3. 点击"延续隐私保护"按钮
4. 选择续费年限
5. 完成支付

## 验证隐私保护效果

开启隐私保护后，可通过以下方式验证：

### WHOIS查询验证

1. 访问任意WHOIS查询网站
2. 输入已开启隐私保护的域名
3. 查看查询结果中的联系信息是否被隐藏
:::info 说明
部分WHOIS查询网站可能会缓存查询结果，建议查询时选择更新缓存或使用多个查询工具进行交叉验证
:::

**开启前的WHOIS信息：**
```
# whois.cnnic.cn

Domain Name: example.cn
ROID: 2024-cn
Domain Status: ok
Registrant: xxx
Registrant Contact Email: xxxx
Sponsoring Registrar: 成都垦派科技有限公司
Name Server: ns3.dnsv4.com
Name Server: ns4.dnsv4.com
Registration Time: 2024-08-22 17:05:16
Expiration Time: 2028-08-22 17:05:16
DNSSEC: signedDelegation
```

**开启后的WHOIS信息：**
```
# whois.cnnic.cn

Domain Name: example.cn
ROID: 2024-cn
Domain Status: ok
Registrant: 该域名已采取WHOIS隐私保护服务
Sponsoring Registrar: 成都垦派科技有限公司
Name Server: ns3.dnsv4.com
Name Server: ns4.dnsv4.com
Registration Time: 2024-08-22 17:05:16
Expiration Time: 2028-08-22 17:05:16
DNSSEC: signedDelegation
```

### 生效时间

- 隐私保护服务开启后，通常在2-24小时内生效
- 解除隐私保护后，原始信息恢复显示时间为2-24小时

## 常见问题

### Q：隐私保护会影响域名正常使用吗？

A：不会影响，隐私保护只是隐藏WHOIS查询中的联系信息，不会影响：
- 域名解析功能
- 网站正常访问
- 邮件服务使用
- SSL证书申请

### Q：开启隐私保护后还需要保持联系信息准确吗？

A：是的，虽然联系信息被隐藏，但您仍需：
- 保持注册信息的真实性和准确性
- 及时更新联系邮箱和电话
- 响应注册商的重要通知

### Q：域名转移会影响隐私保护服务吗？

A：不会影响。根据CNNIC规定：
- 域名转移到其他注册商，隐私保护服务继续有效
- 无需在转入方注册商重新购买隐私保护
- 服务剩余期限和到期时间保持不变

### Q：隐私保护到期后会自动恢复原信息吗？

A：是的，隐私保护服务到期后：
- 域名WHOIS信息将自动恢复公开显示
- 建议在到期前及时续费或开启自动续费
- 服务到期前会收到提醒通知

## 联系客服

如果在隐私保护服务使用过程中遇到问题，请联系宝塔客服：

- **微信客服**：访问 https://www.bt.cn/new/wechat_customer

## 相关文档

- [域名注册](./domain-registration.md)
- [域名续费](./domain-renewal.md)
- [信息模板管理](./info-template.md)