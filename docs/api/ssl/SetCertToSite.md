---
sidebar_position: 16
title: SetCertToSite (SSL)
description: 将证书夹中的 SSL 证书部署到指定网站
---

# SetCertToSite (SSL)

将证书夹中已保存的 SSL 证书部署到指定网站，开启 HTTPS。

- **路由**：`POST /ssl`
- **action**：`SetCertToSite`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `SetCertToSite` |
| ssl_hash | 是 | String | 证书 hash（通过 `get_cert_list` 获取） |
| siteName | 是 | String | 目标网站域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 部署成功 |
| msg | String | `SSL开启成功!` |
| csr | String | 部署的证书链（PEM 格式） |

## 示例

### 请求

```
POST /ssl HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=SetCertToSite&ssl_hash=6da02a66c92a01d07b3aab68bf1317e6&siteName=testapi.bt.local
```

### 响应

```json
{"status": true, "msg": "SSL开启成功!", "csr": "-----BEGIN CERTIFICATE-----\n..."}
```

## 相关接口

- [get_cert_list](./get_cert_list.md) — 获取可用证书列表
- [get_cert_info](./get_cert_info.md) — 证书详情
