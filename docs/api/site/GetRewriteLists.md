---
sidebar_position: 24
title: GetRewriteLists
description: 获取所有可用的伪静态规则模板文件列表
---

# GetRewriteLists

获取所有可用的伪静态规则模板文件列表，按站点和模板分类。

- **路由**：`POST /site`
- **action**：`GetRewriteLists`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetRewriteLists` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| err_site | Array | 配置异常的站点列表 |
| site_rewrites | Array | 各站点当前使用的规则 |
| template_rewrites | Array | 可用模板列表 |

## 示例

```json
{
    "err_site": [],
    "site_rewrites": [],
    "template_rewrites": [
        {"name": "wordpress", "file": "/www/server/panel/rewrite/nginx/wordpress.conf"},
        {"name": "laravel5", "file": "/www/server/panel/rewrite/nginx/laravel5.conf"}
    ]
}
```
