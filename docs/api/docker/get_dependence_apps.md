---
sidebar_position: 23
title: get_dependence_apps
description: 查询应用的依赖是否已安装
---

# get_dependence_apps

查询指定应用所需的依赖应用（如数据库）是否已安装。

- **路由**：`POST /mod/docker/com/get_dependence_apps/stype`
- **方法**：POST

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| depend_app | 是 | String | JSON 数组，依赖应用列表，如 `[{"app_name":"mysql","app_type":"Database"}]` |

## 示例

```json
{"code": 0, "status": true, "data": [{"appname": "mysql", "app_type": "Database", "installed": []}]}
```

> `installed` 为空表示该依赖尚未安装。

## 相关接口

- [create_app](./create_app.md) — 安装应用
