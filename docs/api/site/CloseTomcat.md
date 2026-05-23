---
sidebar_position: 52
title: CloseTomcat
description: 关闭网站的 Tomcat 反向代理配置
---

# CloseTomcat

移除指定网站的 Tomcat 反向代理配置（Nginx/Apache 到 Tomcat 的转发）。

- **路由**：`POST /site`
- **action**：`CloseTomcat`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `CloseTomcat` |
| siteName | 是 | String | 网站域名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Boolean | `true` 关闭成功，`false` Tomcat 未安装 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=CloseTomcat&siteName=testapi.bt.local
```

### 响应

```
false
```
