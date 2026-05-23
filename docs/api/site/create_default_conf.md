---
sidebar_position: 40
title: create_default_conf
description: 获取创建网站时的默认配置项（404页面、默认首页、日志切割等）
---

# create_default_conf

获取新建网站时的全局默认配置状态，包括 404 页面、默认首页、日志切割、CDN IP 获取等开关。

- **路由**：`POST /site`
- **action**：`create_default_conf`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `create_default_conf` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| page_404 | Boolean | 是否自动创建 404 页面 |
| page_index | Boolean | 是否自动创建默认首页 |
| log_split | Boolean | 是否开启日志切割 |
| cdn_ip | Boolean | 是否获取 CDN IP |
| cdn_recursive | Boolean | CDN 递归获取 |
| log_path | String | 日志存储路径 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=create_default_conf
```

### 响应

```json
{"page_404": true, "page_index": true, "log_split": false, "cdn_ip": false, "cdn_recursive": false, "log_path": "/www/wwwlogs"}
```
