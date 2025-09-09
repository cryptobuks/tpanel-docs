---
sidebar_position: 5
description: 域名系统安全扩展（DNSSEC）配置 - 如何为域名配置DNSSEC以提高DNS安全性
---

# 域名系统安全扩展（DNSSEC）配置

## 操作场景

域名系统安全扩展（DNS Security Extensions，简称DNSSEC）是一套DNS安全认证机制，通过数字签名技术来验证DNS响应的真实性和完整性，防止DNS缓存污染、DNS劫持等安全威胁。

作为域名注册商，宝塔支持为您的域名添加DS（Delegation Signer）记录，配合DNS服务商的DNSSEC签名功能，为您的域名提供更高级别的安全保护。

:::info 重要说明
- 宝塔作为域名注册商，只能添加DS记录到域名的注册信息中
- 实际的DNSSEC签名需要由DNS服务商（如CloudFlare、阿里云DNS等）提供
- 配置DNSSEC需要DNS服务商和注册商双方配合完成
- **宝塔暂不支持用户自助配置DS记录，需要联系客服协助完成**
:::

## 前提条件

- 域名已在宝塔完成注册或已转入宝塔管理
- DNS服务商支持DNSSEC签名功能
- 已从DNS服务商获取DS记录信息

## DNSSEC工作原理

DNSSEC通过以下机制确保DNS安全：

```mermaid
flowchart TB
  %% ===== 查询主路径 =====
  U[用户] --> R[递归解析器/验证器]
  R --> ROOT[根服务器]
  ROOT --> R
  R --> TLD[TLD 服务器]
  TLD --> R
  R --> AUTH[权威服务器]
  AUTH --> R
  R --> ANSWER[解析结果（已完成 DNSSEC 验证）]
  ANSWER --> U

  %% ===== 信任锚与关键记录（作为独立节点展示） =====
  TA[信任锚：根 KSK] --- R

  ROOT --- z0_dnskey[根区 DNSKEY（K/Z）]
  ROOT --- z0_ds[DS for COM（指向 COM KSK 摘要）]

  TLD --- z1_dnskey[COM 区 DNSKEY（K/Z）]
  TLD --- z1_ds[DS for example.com（指向域名 KSK 摘要）]
  TLD --- z1_rrsig[COM 区 RRSIG]

  AUTH --- z2_dnskey[example.com 区 DNSKEY（K/Z 或 CSK）]
  AUTH --- z2_rrsig[应答 RR 集 RRSIG（通常由 ZSK 签）]

  %% ===== 验证链（用虚线指示校验顺序，无连线文字以提升兼容性） =====
  R -.-> z0_dnskey
  z0_dnskey -.-> z0_ds

  R -.-> z1_dnskey
  z1_dnskey -.-> z1_rrsig

  R -.-> z2_dnskey
  z2_dnskey -.-> z2_rrsig
  z2_rrsig -.-> ANSWER

  %% ===== 样式 =====
  style ROOT fill:#FF6B6B,stroke:#333,stroke-width:2px,color:#fff
  style TLD  fill:#4ECDC4,stroke:#333,stroke-width:2px,color:#fff
  style AUTH fill:#45B7D1,stroke:#333,stroke-width:2px,color:#fff
  style R    fill:#7D5FFF,stroke:#333,stroke-width:2px,color:#fff
  style U    fill:#444,stroke:#333,stroke-width:2px,color:#fff
  style ANSWER fill:#B4F8C8,stroke:#333,color:#000

  style z0_ds fill:#FFDAB9,stroke:#333,color:#000
  style z1_ds fill:#FFDAB9,stroke:#333,color:#000
  style z0_dnskey fill:#FFF4B8,stroke:#333,color:#000
  style z1_dnskey fill:#FFF4B8,stroke:#333,color:#000
  style z2_dnskey fill:#FFF4B8,stroke:#333,color:#000
  style z1_rrsig fill:#E6F3FF,stroke:#333,color:#000
  style z2_rrsig fill:#E6F3FF,stroke:#333,color:#000
  style TA fill:#FFE066,stroke:#333,color:#000
```

## 配置步骤

### 步骤1：在DNS服务商启用DNSSEC

1. 登录您的DNS服务商管理控制台
2. 找到DNSSEC配置选项
3. 启用DNSSEC签名功能
4. 等待DNS服务商生成DNSKEY和DS记录

:::tip 提示
不同DNS服务商的DNSSEC配置界面可能有所不同，请参考各服务商的具体文档：
- CloudFlare：在"DNS"选项卡中找到"DNSSEC"
- 阿里云DNS：在"安全设置"中找到"DNSSEC"
- 腾讯云DNS：在"域名解析"中找到"DNSSEC"
:::

### 步骤2：获取DS记录信息

从DNS服务商获取以下DS记录信息：
- **Key Tag**：密钥标签
- **Algorithm**：加密算法（通常为7或8）
- **Digest Type**：摘要类型（通常为1或2）
- **Digest**：摘要值

示例DS记录：
```
2371 13 2 9388FDC839A35EA747E37A2B8A9D76BE2E56D0275F1A01F000148A916167B45B
```

### 步骤3：联系宝塔客服添加DS记录

由于DNSSEC配置涉及域名安全性，宝塔暂不支持用户自助配置DS记录。请按照以下步骤联系客服：

1. 准备好从DNS服务商获取的DS记录信息：
   - Key Tag：`2371`
   - Algorithm：`13`
   - Digest Type：`2`
   - Digest：`9388FDC839A35EA747E37A2B8A9D76BE2E56D0275F1A01F000148A916167B45B`

2. 联系宝塔客服：
   - **微信客服**：访问 https://www.bt.cn/new/wechat_customer

3. 向客服提供以下信息：
   - 需要配置DNSSEC的域名
   - 完整的DS记录信息（Key Tag、Algorithm、Digest Type、Digest）
   - 您的宝塔账号信息

4. 等待客服完成DS记录配置

### 步骤4：验证DNSSEC配置

配置完成后，需要等待DNS传播（通常需要24-48小时），然后可以通过以下方式验证：

#### 使用在线工具验证
- [Verisign DNSSEC Debugger](https://dnssec-debugger.verisignlabs.com/)
- [DNSViz](https://dnsviz.net/)

#### 使用命令行工具验证
```bash
# 查询DS记录
dig DS example.com

# 使用dnssec-validate验证
dig +dnssec example.com
```

#### 验证结果说明
- **成功**：显示验证通过，DNSSEC配置正确
- **失败**：显示错误信息，需要检查配置

## 常见问题

### Q：配置DNSSEC后网站无法访问怎么办？

A：可能的原因和解决方案：
1. **DS记录配置错误**：检查Key Tag、Algorithm、Digest Type和Digest是否正确
2. **DNS传播未完成**：等待24-48小时让DNS记录全球传播
3. **DNS服务商配置问题**：联系DNS服务商确认DNSSEC签名是否正常

### Q：如何删除DNSSEC配置？

A：删除步骤：
1. 联系宝塔客服申请删除DS记录
2. 在DNS服务商处关闭DNSSEC签名
3. 等待DNS传播完成

### Q：更换DNS服务商后需要重新配置DNSSEC吗？

A：是的，更换DNS服务商后需要：
1. 在新DNS服务商启用DNSSEC
2. 获取新的DS记录信息
3. 联系宝塔客服更新DS记录

## 相关文档

- [域名注册](./domain-registration.md)
- [信息模板管理](./info-template.md)

:::warning 注意
- DNSSEC配置错误可能导致域名解析失败，请在配置前充分了解相关知识
- 建议先在测试域名上进行DNSSEC配置练习
- 如有疑问，请联系宝塔技术支持或DNS服务商获取帮助
:::
