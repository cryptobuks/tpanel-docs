---
sidebar_position: 38
title: modify_tomcat
description: 修改 Tomcat 的配置（端口、用户、JDK、备注等）
---

# modify_tomcat

修改已安装 Tomcat 的配置参数。

- **路由**：`GET /mod/java/project/modify_tomcat/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| tomcat_name | 是 | String | Tomcat 名称，如 `tomcat9` |
| port | 否 | Integer | 新端口 |
| user | 否 | String | 运行用户 |
| jdk_path | 否 | String | JDK 路径 |
| ps | 否 | String | 备注 |
| log_path | 否 | String | 日志路径 |
| auto_restart | 否 | String | `"1"` 开机自启 |

## 示例

```json
{"status": true, "msg": "设置Tomcat完成"}
```

## 相关接口

- [get_tomcat_list](./get_tomcat_list.md) — 查看 Tomcat 列表
