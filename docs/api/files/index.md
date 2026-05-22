---
sidebar_position: 0
title: 文件管理
description: 宝塔面板文件管理 API — 文件浏览、创建、编辑、权限管理
---

# 文件管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::


> 路由 `POST /files` | 已验证 5 个接口

管理服务器文件和目录的浏览、创建、读取、写入、复制、移动、删除等操作。

## 接口列表

### 浏览

- [GetDir](./GetDir.md) — 目录文件列表

### 操作

- [UploadFile](./UploadFile.md) — 上传文件（multipart）
- [CreateFile](./CreateFile.md) — 创建文件/目录/删除
- [CopyFile](./CopyFile.md) — 复制/移动文件
- [GetFileBody](./GetFileBody.md) — 读取/写入文件内容
- [GetFileAccess](./GetFileAccess.md) — 文件权限信息
