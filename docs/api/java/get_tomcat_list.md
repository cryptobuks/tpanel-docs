---
sidebar_position: 25
title: get_tomcat_list
description: 获取已安装的 Tomcat 版本及运行状态
---

# get_tomcat_list

获取服务器上所有已安装 Tomcat 的版本、路径、端口和运行状态。

- **路由**：`GET /mod/java/project/get_tomcat_list/stype`
- **方法**：GET

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| tomcatX | Object | 以版本号为 key，每项含 `status`、`path`、`port`、`running`、`jdk_path`、`config_path` |

## 示例

```json
{"tomcat9": {"status": true, "path": "/usr/local/bttomcat/tomcat9", "port": 8233, "running": false, "config_path": "/usr/local/bttomcat/tomcat9/conf/server.xml"}}
```
