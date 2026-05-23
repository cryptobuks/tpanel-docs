---
sidebar_position: 34
title: multi_set_project
description: 批量启动/停止 Java 项目
---

# multi_set_project

批量启动或停止多个 Java 项目。需通过 POST body `data` 参数传递 JSON。

- **路由**：`POST /mod/java/project/multi_set_project/stype`
- **方法**：POST

## 输入参数（POST body `data` JSON）

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_names | 是 | Array\<String\> | 项目名称列表 |
| operation | 是 | String | `"start"` 启动 / `"stop"` 停止 |

## 示例

### 请求

```
POST /mod/java/project/multi_set_project/stype
Content-Type: application/x-www-form-urlencoded

request_time=xxx&request_token=xxx&data={"project_names":["myapp"],"operation":"stop"}
```

### 响应

```json
{"status": true, "msg": "停止成功", "data": {"project_names": ["myapp"]}}
```
