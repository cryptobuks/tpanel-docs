---
sidebar_position: 3
title: install_tomcat_new
description: 异步安装指定版本的 Tomcat
---

# install_tomcat_new

提交 Tomcat 安装任务到后台队列，异步执行。

- **路由**：`GET /mod/java/project/install_tomcat_new/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| version | 是 | String | Tomcat 版本：`7`、`8`、`9`、`10` |
| java_path | 否 | String | 指定 JDK 路径（不传则使用默认 JDK） |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 已加入安装队列 |

## 示例

### 请求

```
GET /mod/java/project/install_tomcat_new/stype?request_time=xxx&request_token=xxx&version=9
```

### 响应

```json
{"status": true, "msg": "已添加到安装任务，请在消息盒子中查看安装情况"}
```
