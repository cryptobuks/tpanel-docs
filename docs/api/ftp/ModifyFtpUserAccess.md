---
sidebar_position: 11
title: ModifyFtpUserAccess
description: 修改 FTP 用户的带宽和存储限制
---

# ModifyFtpUserAccess

修改指定 FTP 用户的下载带宽、上传带宽和最大存储空间限制。

- **路由**：`POST /ftp`
- **action**：`ModifyFtpUserAccess`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `ModifyFtpUserAccess` |
| username | 是 | String | FTP 用户名 |
| download_bandwidth | 否 | String | 下载带宽限制，如 `100KB`、`1MB`，默认 `0KB` |
| upload_bandwidth | 否 | String | 上传带宽限制，默认 `0KB` |
| max_size | 否 | String | 最大存储空间，如 `100MB`、`1GB`，默认 `0MB` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 修改成功 |

## 示例

### 请求

```
POST /ftp HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=ModifyFtpUserAccess&username=err_test&download_bandwidth=100KB&upload_bandwidth=50KB&max_size=100MB
```

### 响应

```json
{"status": true, "msg": "修改成功"}
```
