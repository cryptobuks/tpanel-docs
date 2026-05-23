---
sidebar_position: 8
title: download_cert
description: 下载 ACME 签发的证书文件
---

# download_cert

下载指定订单的证书文件到本地保存路径。

- **路由**：`POST /acme`
- **action**：`download_cert`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `download_cert` |
| index | 是 | String | 订单索引 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| cert | String | 证书内容（PEM 格式） |
| private_key | String | 私钥内容 |
| fullchain | String | 完整证书链 |
| cert_timeout | Integer | 证书到期时间戳 |
| domains | Array | 证书覆盖的域名 |

## 示例

### 请求

```
POST /acme HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=download_cert&index=851cc157ad22888459e59c3cfdc5ac95
```

### 响应

```json
{
  "cert": "-----BEGIN CERTIFICATE-----\n...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...",
  "domains": ["dnstest.cc"]
}
```
