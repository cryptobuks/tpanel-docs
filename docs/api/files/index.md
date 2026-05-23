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

> 路由 `POST /files` | 已验证 30 个接口

管理服务器文件系统：浏览目录、读写文件、上传、复制及查询权限。

## 接口列表

### 文件浏览
- [GetDir](./GetDir.md) — 获取目录列表
- [GetDirNew](./GetDirNew.md) — 获取目录列表（新版）
- \[SaveFileBody\]\(\./SaveFileBody\.md\) — 保存文件内容\n- \[GetFileBody\](./GetFileBody.md) — 读取文件内容
- [GetFileAccess](./GetFileAccess.md) — 查询文件权限
- [get_videos](./get_videos.md) — 获取视频文件列表

### 文件操作
- [CopyFile](./CopyFile.md) — 复制文件或目录
- [CreateFile](./CreateFile.md) — 创建文件
- [DeleteDir](./DeleteDir.md) — 删除文件或目录
- [CreateLink](./CreateLink.md) — 创建软链接
- [UploadFile](./UploadFile.md) — 上传文件
- [CheckExistsFiles](./CheckExistsFiles.md) — 检查文件是否存在
- [upload_files_exists](./upload_files_exists.md) — 批量检查文件是否存在
- [mutil_unzip](./mutil_unzip.md) — 批量解压

### 回收站
- [Get_Recycle_bin](./Get_Recycle_bin.md) — 回收站列表
- [Close_Recycle_bin](./Close_Recycle_bin.md) — 清空回收站
- [Recycle_bin](./Recycle_bin.md) — 开关回收站
- [Re_Recycle_bin](./Re_Recycle_bin.md) — 恢复回收站文件

### 工具
- [get_path_size](./get_path_size.md) — 获取路径磁盘占用
- [test_path](./test_path.md) — 检测路径是否存在
- [get_composer_version](./get_composer_version.md) — 获取 Composer 版本
- [update_composer](./update_composer.md) — 更新 Composer
- [install_rar](./install_rar.md) — 安装 RAR 支持
- [get_files_store](./get_files_store.md) — 收藏目录列表
- [remove_download_url](./remove_download_url.md) — 删除分享链接
- [get_bt_sync_status](./get_bt_sync_status.md) — 文件同步状态

### 安全
- [file_webshell_check](./file_webshell_check.md) — 文件木马检测
- [dir_webshell_check](./dir_webshell_check.md) — 目录木马扫描
- [send_baota](./send_baota.md) — 提交误报反馈

### 日志与任务
- [GetFileHistory](./GetFileHistory.md) — 文件操作日志
- [file_history_list](./file_history_list.md) — 文件编辑历史
- [RemoveTask](./RemoveTask.md) — 删除后台任务
- [ActionTask](./ActionTask.md) — 激活任务队列

### 备份
- [list_backups](./list_backups.md) — 云存储备份列表
