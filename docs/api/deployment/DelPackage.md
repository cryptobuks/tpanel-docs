---
sidebar_position: 5
title: DelPackage
description: 删除已部署的项目
---

# DelPackage

删除通过一键部署安装的项目。

- **路由**：`POST /deployment`
- **action**：`DelPackage`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DelPackage` |
| dname | 是 | String | 部署名称 |
| site_name | 是 | String | 网站名称 |

## 示例

```json
{"status": true, "msg": "删除成功!"}
```
