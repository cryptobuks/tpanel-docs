---
sidebar_position: 4
title: setPort
description: 修改 FTP 服务监听端口
---

# setPort

修改 Pure-FTPd 的监听端口，并自动更新防火墙规则。

- **路由**：`POST /ftp`
- **action**：`setPort`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `setPort` |
| port | 是 | Integer | 新端口号 |

## 示例

```
POST /ftp HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=setPort&port=21
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "修改成功"}
```
