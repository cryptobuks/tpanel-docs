---
sidebar_position: 0
title: 文件管理
description: 宝塔面板文件管理 API — 文件上传、复制、读取与目录浏览
keywords: [宝塔面板, API, 文件管理, 上传文件, 目录浏览, BT Panel]
---

# 文件管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::

> 路由 `POST /files` | 已验证 6 个接口

管理服务器文件系统：浏览目录、读写文件、上传、复制及查询权限。

## 接口列表

- [CopyFile](./CopyFile.md) — 复制文件或目录
- [CreateFile](./CreateFile.md) — 创建文件
- [GetDir](./GetDir.md) — 获取目录列表
- [GetFileAccess](./GetFileAccess.md) — 查询文件权限
- [GetFileBody](./GetFileBody.md) — 读取文件内容
- [UploadFile](./UploadFile.md) — 上传文件
