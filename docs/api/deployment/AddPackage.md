---
sidebar_position: 8
title: AddPackage
description: 添加自定义的一键部署软件包
---

# AddPackage

添加自定义的一键部署软件包，支持 PHP 和 Java 两种项目类型。

- **路由**：`POST /deployment`
- **action**：`AddPackage`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `AddPackage` |
| name | 是 | String | 软件包英文名称（唯一） |
| title | 是 | String | 软件包显示标题 |
| version | 是 | String | 版本号 |
| project_type | 否 | String | 项目类型：`php`(默认) / `java` |

### PHP 项目额外参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| php | 是 | String | PHP 版本，如 `74` |
| enable_functions | 是 | String | 需要解禁的 PHP 函数 |

### Java 项目额外参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| java_version | 是 | String | JDK 版本 |
| mysql_version | 是 | String | MySQL 版本 |

> 注意：此接口在部分版本有 HTTP 500 服务端错误。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 添加成功 |

## 示例

```json
{"status": true, "msg": "添加成功"}
```
