---
sidebar_position: 59
title: set_dns_domains
description: 批量为域名设置 DNS API 解析记录
---

# set_dns_domains

批量为多个域名设置 DNS API 解析记录（自动添加/更新 DNS 解析）。

- **路由**：`POST /site`
- **action**：`set_dns_domains`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_dns_domains` |
| domains | 是 | String | JSON 数组，域名列表 `["example.com","test.com"]` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 操作完成 |
| success_list | Array | 设置成功的域名列表 |
| err_list | Array | 设置失败的域名及错误信息 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_dns_domains&domains=["test.com"]
```

### 响应

```json
{"status": true, "msg": "", "success_list": [], "err_list": [{"domain": "test.com", "error": "没有找到域名为test.com的有效的DNS API密钥信息"}]}
```
