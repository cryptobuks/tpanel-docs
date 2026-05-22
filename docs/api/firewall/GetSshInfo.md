---
sidebar_position: 1
title: GetSshInfo
description: 获取防火墙和 SSH 状态
---

# GetSshInfo

获取当前防火墙状态、SSH 端口和状态、Ping 状态。

- **路由**：`POST /firewall`
- **action**：`GetSshInfo`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetSshInfo` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| port | Integer | SSH 端口 |
| status | Boolean | SSH 是否运行 |
| ping | Boolean | Ping 是否开启 |
| firewall_status | Boolean | 防火墙是否开启 |

## 示例

```json
{"port": 22, "status": true, "ping": true, "firewall_status": true}
```
