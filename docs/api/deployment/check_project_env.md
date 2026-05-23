---
sidebar_position: 6
title: check_project_env
description: 检查服务器环境是否满足项目部署要求
---

# check_project_env

检查当前服务器环境是否满足项目部署的基本要求（MySQL、Nginx、Redis 等）。

- **路由**：`POST /deployment`
- **action**：`check_project_env`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| mysql_version | String | MySQL 版本 |
| mysql | Boolean | MySQL 是否可用 |
| nginx | Boolean | Nginx 是否可用 |
| redis | Boolean | Redis 是否可用 |
| ftp | Boolean | FTP 是否可用 |

## 示例

```json
{"mysql_version": "5.7.44", "mysql": true, "nginx": true, "redis": false, "ftp": false}
```
