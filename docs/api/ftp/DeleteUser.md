---
sidebar_position: 2
title: DeleteUser
description: 删除 FTP 用户
---

# DeleteUser

删除 FTP 用户。

- **路由**：`POST /ftp`
- **action**：`DeleteUser`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DeleteUser` |
| id | 是 | Integer | FTP 用户在 `ftps` 表中的 ID |
| username | 是 | String | FTP 用户名 |

### 获取 FTP 用户 ID

通过 `/data` 接口查询：

```
action=getData&table=ftps&type=-1
```

## 示例

```
POST /ftp HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=DeleteUser&id=3&username=api_ftp_doc
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "删除成功"}
```
