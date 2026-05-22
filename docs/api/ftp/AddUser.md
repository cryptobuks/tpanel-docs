---
sidebar_position: 1
title: AddUser
description: 添加 FTP 用户
---

# AddUser

创建新的 FTP 用户。

- **路由**：`POST /ftp`
- **action**：`AddUser`
- **前置条件**：面板已安装 Pure-FTPd

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `AddUser` |
| ftp_username | 是 | String | FTP 用户名（不含空格） |
| ftp_password | 是 | String | FTP 密码（不少于 6 位） |
| path | 是 | String | 用户主目录，如 `/www/wwwroot/testapi.bt.local` |
| ps | 否 | String | 备注信息 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 添加成功 |
| msg | String | `添加成功` |

## 示例

```json
{"status": true, "msg": "添加成功"}
```

## 相关接口

- [DeleteUser](./DeleteUser.md)
- [SetUserPassword](./SetUserPassword.md)
- [SetStatus](./SetStatus.md)
