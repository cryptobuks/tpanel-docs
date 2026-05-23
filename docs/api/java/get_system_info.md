---
sidebar_position: 1
title: get_system_info
description: 获取 Java 运行环境状态 — JDK 版本、Tomcat 版本
---

# get_system_info

获取服务器上已安装和可安装的 JDK、Tomcat 版本信息。

- **路由**：`GET /mod/java/project/get_system_info/stype`
- **方法**：GET

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| data.jdk_info | Array\<Object\> | JDK 列表，每项含 `name`、`path`、`is_current` |
| data.tomcat_info | Array\<Object\> | Tomcat 版本列表 |

## 示例

```json
{
  "status": true, "data": {
    "jdk_info": [
      {"name": "jdk1.8.0_371", "path": "/www/server/java/jdk1.8.0_371/bin/java", "is_current": true},
      {"name": "jdk-11.0.19", "path": "", "is_current": false}
    ],
    "tomcat_info": [{"name": "tomcat9", "status": true, "jdk_path": "..."}]
  }
}
```
