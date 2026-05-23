---
sidebar_position: 13
title: bind_extranet
description: 为 Java 项目开放外网映射（生成 Nginx 配置文件）
---

# bind_extranet

为 Java 项目生成 Nginx 反向代理配置文件，开放外网访问。**部署 SSL 证书前必须执行此步骤**。

**前置条件**：创建项目时已通过 `domains` 参数绑定了域名。

- **路由**：`GET /mod/java/project/bind_extranet/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |

## 示例

### 请求

```
GET /mod/java/project/bind_extranet/stype?request_time=xxx&request_token=xxx&project_name=myapp
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```

## 相关接口

- [create_spring_boot_project](./create_spring_boot_project.md) — 创建项目（需带 domains）
- [unbind_extranet](./unbind_extranet.md) — 取消外网映射
