---
sidebar_position: 21
title: CloseToHttps
description: 关闭 HTTP 到 HTTPS 的强制跳转
---

# CloseToHttps / HttpToHttps

关闭或开启 HTTP 到 HTTPS 的强制跳转。

- **路由**：`POST /site`
- **action**：`CloseToHttps` 或 `HttpToHttps`

## CloseToHttps

关闭 HTTP→HTTPS 强制跳转。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `CloseToHttps` |
| siteName | 是 | String | 网站域名 |

## HttpToHttps

开启 HTTP→HTTPS 强制跳转。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `HttpToHttps` |
| siteName | 是 | String | 网站域名 |

:::caution
HttpToHttps 需要 SSL 证书已部署，否则返回 `"当前未开启SSL"`。
:::

## 示例

### 关闭跳转

```
action=CloseToHttps&siteName=testapi.bt.local
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "设置成功"}
```

### 开启跳转（需 SSL）

```
action=HttpToHttps&siteName=testapi.bt.local
```

```json
{"status": true, "msg": "设置成功"}
```
