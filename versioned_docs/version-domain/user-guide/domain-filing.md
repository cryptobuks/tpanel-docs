---
sidebar_position: 3
title: "域名 ICP 备案指南：流程与材料准备"
description: 详解对中国境内提供服务的网站/APP 必须完成 ICP 备案的依据，包含域名注册→实名认证→ICP 备案→解析→SSL 安装全流程、各环节预计耗时与服务商接入备案说明。
keywords: [ICP 备案流程, 域名备案指南, 接入商备案, 通信管理局审核, 堆塔域名备案]
tags: [域名使用, ICP 备案]
---

# 域名备案指南

## 操作场景

根据[国务院令第292号《互联网信息服务管理办法》](https://www.gov.cn/gongbao/content/2000/content_60531.htm)和[《非经营性互联网信息服务备案管理办法》](https://www.gov.cn/gongbao/content/2005/content_93018.htm)规定，国家对经营性互联网信息服务实行许可制度，对非经营性互联网信息服务实行备案制度。未获取许可或者未履行备案手续的，不得从事互联网信息服务，否则属于违法行为。 

因此，所有对中国境内提供服务的网站/APP（非经营性互联网信息服务）都必须先进行 ICP 备案，备案成功并获取通信管理局下发的 ICP 备案号后才能开通访问。**但堡塔作为域名注册服务提供商，无法直接为用户提供 ICP 备案服务，您需要前往服务器提供商处进行备案申请，本文仅提供备案所需材料和流程的参考。**

### 域名注册、ICP备案及域名解析流程

```mermaid
flowchart LR
    A[域名注册] --> B[域名实名认证]
    B --> C[ICP备案]
    C --> D[域名解析]
    D --> E[安装SSL证书]
    
    A1[所需时间：10-15分钟]
    B1[需审核通过<br/>所需时间：3-7个工作日]
    C1[审核通过所需时间：<br/>接入商审核：约1-2个工作日<br/>各省通信管理局审核：约20个工作日]
    D1[所需时间：10-15分钟]
    E1[所需时间：0-1个小时]
    
    A --- A1
    B --- B1
    C --- C1
    D --- D1
    E --- E1
    
    style A fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style B fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style C fill:#F5A623,stroke:#333,stroke-width:2px,color:#fff
    style D fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style E fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    
    style A1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style B1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style C1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style D1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style E1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
```
:::warning 重要提醒
ICP备案是整个流程中耗时最长的环节，建议您：
1. 提前准备好所有备案材料
2. 确保域名实名认证信息与备案主体信息一致
3. 在域名实名认证完成3天后再提交备案申请
4. 保持备案联系电话畅通，及时响应管局核查
:::

### 详细备案操作流程

```mermaid
flowchart LR
    A[进入接入商备案入口] --> B[填写主体信息]
    B --> C[材料上传]
    C --> D[提交初审]
    D --> E[短信核验]
    E --> F[等待管局审核]
    F --> G[备案完成]
    
    A1[所需时间：5-10分钟]
    B1[需准备各类证件<br/>所需时间：30-60分钟]
    C1[接入商审核<br/>所需时间：1-2个工作日]
    D1[工信部短信验证<br/>所需时间：24小时内完成]
    E1[各省通信管理局审核<br/>所需时间：约20个工作日]
    F1[获得ICP备案号]
    
    A --- A1
    C --- B1
    D --- C1
    E --- D1
    F --- E1
    G --- F1
    
    style A fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style B fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style C fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style D fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style E fill:#F5A623,stroke:#333,stroke-width:2px,color:#fff
    style F fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    style G fill:#4A90E2,stroke:#333,stroke-width:2px,color:#fff
    
    style A1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style B1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style C1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style D1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style E1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
    style F1 fill:#f9f9f9,stroke:#ddd,stroke-width:1px
```

## 材料准备
以下是进行 ICP 备案所需的基本材料，详细材料请参照各厂商的要求：

- [备案所需材料——腾讯云](https://cloud.tencent.com/document/product/243/18914)
- [ICP备案所需资料——阿里云](https://help.aliyun.com/zh/icp-filing/basic-icp-service/user-guide/required-materials)
- [准备备案材料——华为云](https://support.huaweicloud.com/prepare-icp/icp_02_0045.html)


### 材料准备清单

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="personal" label="个人备案" default>

#### 个人备案清单
- [ ] 身份证正反面照片（高清）
- [ ] 域名证书（部分省份需要，[如何获取域名证书](./domain-certificate.md)）
- [ ] 域名实名认证截图（部分厂商用作实名核验比对）
- [ ] 暂住证/居住证（在非户籍地备案时需要提供）
- [ ] 网站建设方案书（主体下备案网站达到一定数量时需要提供）
- [ ] APP 图标（如涉及移动应用）

</TabItem>
<TabItem value="enterprise" label="企业备案">

#### 企业备案清单
- [ ] 企业营业执照或相关证件
- [ ] 法定代表人身份证正反面
- [ ] 网站负责人身份证正反面
- [ ] 法定代表人授权书（如适用）
- [ ] 主体负责人授权书（如适用）
- [ ] ICP 负责人授权书（如适用）
- [ ] 域名证书（如适用，[如何获取域名证书](./domain-certificate.md)）
- [ ] 域名实名认证截图（非注册商域名）
- [ ] 前置审批文件（特殊行业）
- [ ] 网站建设方案书（多域名时）
- [ ] APP 图标（如涉及移动应用）

**特殊行业前置审批**

如果您的网站涉及以下内容，需要先获得相关部门的前置审批文件：

| 行业类型 | 审批部门 | 所需文件 |
| --- | --- | --- |
| **新闻** | 国家互联网信息办公室 | 互联网新闻信息服务许可证 |
| **出版** | 国家新闻出版署 | 互联网出版许可证 |
| **药品信息** | 国家药品监督管理局 | 互联网药品信息服务资格证书 |
| **医疗器械** | 国家药品监督管理局 | 互联网药品信息服务资格证书 |
| **广播电视** | 国家广播电视总局 | 信息网络传播视听节目许可证 |
| **文化娱乐** | 文化和旅游部 | 网络文化经营许可证 |
| **医疗服务** | 卫生健康委员会 | 互联网医疗卫生信息服务许可证 |

:::warning 重要提醒
- 前置审批必须在备案前完成
- 不同省份对前置审批的要求可能不同
- 建议在准备备案前先咨询相关审批部门
:::

</TabItem>
</Tabs>

:::info 材料说明
- 所有证件需提供原件拍照或彩色扫描件，包含完整边框
- 请勿上传复印件照片、黑白扫描件、证件翻拍照片
- 如需添加水印，文字样式只能为："仅限 ICP 备案使用"
- 建议使用最新证件进行备案
:::

### 备案域名要求
在堡塔注册域名满足以下条件：

- 备案的域名要求为工信部批复的域名后缀
- 域名注册在境内有资质的服务商

**但您需要注意以下几点：**

- 备案的域名实名认证完成后需要约三天时间将实名认证信息入库工信部。建议您在实名认证完成后**至少等待三天**，待实名信息同步入库工信部后再申请 ICP 备案，否则可能存在管局审核时检查不到最新域名实名认证信息，导致 ICP 备案失败的风险。
- 申请备案时填报的备案主体信息应与域名所有者实名认证信息相符，包括但不限于：
  - 域名所有者姓名/公司名称
  - 域名所有者身份证号码/统一社会信用代码
  - 域名所有者证件类型需要与ICP备案时所用证件类型一致

## 操作步骤

以下步骤仅作参考，详情参考各云服务商的文档：
- [如何快速备案您的网站或 APP——腾讯云](https://cloud.tencent.com/document/product/243/39038)
- [ICP备案流程——阿里云](https://help.aliyun.com/zh/icp-filing/basic-icp-service/user-guide/icp-filing-application-overview)
- [快速完成ICP备案——华为云](https://support.huaweicloud.com/qs-icp/icp_07_0002.html)

### 第一步：进入备案系统

1. 登录云服务商控制台
2. 找到"网站备案"或"ICP备案"入口
![备案入口](/img/icp-filing-entry.png)
3. 点击"开始备案"进入备案系统

### 第二步：准备备案材料

1. **查看管局规则**：了解所在省份的具体备案要求

    - [各省管局要求-腾讯云](https://cloud.tencent.com/document/product/243/3474)
    - [学习各地区管局ICP备案规则-阿里云](https://help.aliyun.com/zh/icp-filing/basic-icp-service/user-guide/understand-the-icp-filing-rules-of-each-regional-authority)
    - [各地区管局备案要求-华为云](https://support.huaweicloud.com/prepare-icp/icp_02_0005.html)

2. **准备证件材料**：
   - 个人备案：身份证正反面
   - 企业备案：营业执照、法人身份证、负责人身份证
3. **准备域名材料**：确保域名已完成实名认证

### 第三步：填写备案信息

#### 3.1 填写主体信息
1. 填写备案主体基本信息（个人或企业）
2. 填写主体负责人信息
3. 填写联系地址和联系方式
4. 确保所有信息与证件完全一致

#### 3.2 填写网站信息
1. **网站名称**：
   - 个人网站：不能包含企业、组织性质词汇
   - 企业网站：建议与企业业务相关
2. **网站内容**：选择与实际用途相符的分类（如果是个人网站，一般选择其他）
3. **域名信息**：填写需要备案的域名
4. **服务器信息**：选择对应的云服务器实例
5. **备注/网站内容**：填写网站的具体内容和用途（例如：企业官网使用，展示企业产品信息和企业动态）
![填写网站信息](/img/icp-filing-website-info.png)

### 第四步：上传备案材料

1. **上传证件照片**：
   - 确保照片清晰完整
   - 包含证件四个边角
   - 光线充足，无反光
2. **按要求拍照**：部分平台要求现场拍照，不能使用已有照片
3. **上传特殊材料**：如域名证书（[获取方法](./domain-certificate.md)）、授权书等（根据要求）
![上传备案材料](/img/icp-filing-upload-materials.png)

### 第六步：实名认证核验

1. 根据系统提示进行人脸识别认证
2. 确保光线充足，面部清晰
3. 按照指示完成指定动作
4. 等待系统验证通过

### 第七步：提交初审

1. 检查所有信息无误
2. 确认服务条款
3. 提交备案申请
4. 等待接入商初审（通常1-2个工作日）

### 第八步：电话核验

1. **接听核验电话**：
   - 时间：工作日上午或下午
   - 来电：接入商客服
2. **核验内容**：
   - 确认身份信息
   - 核实联系方式
   - 确认网站用途
   - 核实备案信息真实性
3. **注意事项**：保持电话畅通，信息回答要与提交的一致

### 第九步：短信核验

1. **接收短信**：接入商初审通过后，工信部发送短信到备案手机号
2. **验证步骤**：
   - 点击短信中的验证链接
    ![短信验证码](/img/icp-filing-sms-verification.png)
   - 输入验证码
   - 输入证件号码后6位
   - 输入手机号码
   ![短信核验](/img/icp-filing-miit-sms-verification.png)
3. **时间限制**：必须在24小时内完成，否则申请被退回

### 第十步：管局审核

1. **提交管局**：完成短信核验后自动提交至省通信管理局
2. **审核时间**：7-20个工作日（各省不同）
3. **等待结果**：
   - 审核通过：获得ICP备案号
   - 审核不通过：根据退回意见修改后重新提交

### 第十一步：备案完成

1. **收到备案号**：格式如"京ICP备12345678号"
2. **网站标识**：在网站底部显著位置添加备案号并链接到工信部备案系统
3. **网站上线**：网站可以正常访问

:::warning 重要提醒
- 备案期间网站不能访问（首次备案）
- 短信核验超过24小时未完成会导致申请被退回
- 电话核验时信息必须与提交的完全一致
- 备案成功后必须在网站添加备案号标识
:::
