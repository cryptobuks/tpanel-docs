---
sidebar_position: 2
title: get_config
description: 获取 SSH 安全配置（密钥认证、root 登录、密码登录状态）
---

# get_config

获取当前 SSH 安全配置状态。

- **路由**：`POST /ssh_security`
- **action**：`get_config`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_config` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| rsa_auth | String | RSA 密钥认证状态 |
| pubkey | String | 公钥认证：`yes`/`no` |
| password | String | 密码登录：`yes`/`no` |
| root_is_login | String | root 是否可登录 |
| root_login_type | String | root 登录方式 |
| root_login_types | Object | 可选登录方式列表 |

## 示例

```json
{
    "rsa_auth": "yes",
    "pubkey": "no",
    "password": "no",
    "root_is_login": "no",
    "root_login_type": "no",
    "root_login_types": {"yes": "可密码和密钥登录", "no": "禁止登录"}
}
```
