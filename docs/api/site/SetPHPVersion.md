---
sidebar_position: 71
title: SetPHPVersion
description: 切换网站的 PHP 版本
---

# SetPHPVersion

切换指定网站的 PHP 版本。

- **路由**：`POST /site`
- **action**：`SetPHPVersion`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `SetPHPVersion` |
| siteName | 是 | String | 网站域名 |
| version | 是 | String | PHP 版本号，`"00"` 纯静态，`"74"`/`"80"`/`"81"`/`"82"`/`"83"`/`"84"` 等 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 切换成功 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=SetPHPVersion&siteName=testapi.bt.local&version=00
```

### 响应

```json
{"status": true, "msg": "成功切换网站[testapi.bt.local]的PHP版本为PHP-00"}
```
