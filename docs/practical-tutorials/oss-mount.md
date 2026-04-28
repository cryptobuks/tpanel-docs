---
sidebar_position: 41
title: 对象存储自动挂载插件使用教程
description: 使用宝塔面板（BT Panel）对象存储自动挂载插件，将阿里云 OSS、腾讯云 COS、七牛云 Kodo 等对象存储桶挂载为服务器本地目录，实现大容量文件透明读写。
keywords: [宝塔面板, BT Panel, 对象存储, OSS, COS, Kodo, 远程挂载]
tags: [对象存储, OSS, COS, 挂载, 插件]
---

# 对象存储自动挂载

对象存储自动挂载插件支持阿里云、腾讯云（cosfs）、华为云、京东云、金山云、百度云等主流对象存储，可将对象存储桶挂载到本地，像使用本地文件系统一样直接操作对象存储文件。

![对象存储自动挂载插件主界面](/img/practical-tutorials/oss-mount/image-20260313144406147.png)

> 安装后如遇到报错，可尝试执行插件修复操作。

本文以阿里云为例进行演示，其他平台操作流程相同。

## 配置密钥

首先在云平台控制台获取 AccessKey 信息：

![在阿里云控制台获取 AccessKey 信息](/img/practical-tutorials/oss-mount/image-20260313145200560.png)

在插件中填写阿里云 OSS 的 AccessKey ID 和 AccessKey Secret：

![填写 AccessKey ID](/img/practical-tutorials/oss-mount/image-20260313144627784.png)

![填写 AccessKey Secret](/img/practical-tutorials/oss-mount/image-20260313144726311.png)

信息填写完成后，将提示"设置成功"：

![密钥设置成功提示](/img/practical-tutorials/oss-mount/image-20260313145439219.png)

## 挂载

点击【点击挂载】即可将存储桶挂载到本地。可使用默认挂载地址，也可根据需要自行修改：

![选择挂载地址](/img/practical-tutorials/oss-mount/image-20260313161929900.png)

> 仅当云服务器与对象存储位于同一地域内网时，才可勾选【开启内网挂载】。

![开启内网挂载选项](/img/practical-tutorials/oss-mount/image-20260313162056271.png)

如有其他存储桶未被自动识别，可手动添加：

![手动添加存储桶](/img/practical-tutorials/oss-mount/image-20260313162145022.png)

## 挂载检查

在面板左侧终端中执行 `df -Th` 命令，确认挂载是否生效：

![执行 df -Th 检查挂载状态](/img/practical-tutorials/oss-mount/image-20260313162320089.png)

## 卸载挂载

打开插件，点击已挂载存储桶对应的【卸载】按钮：

![点击卸载按钮](/img/practical-tutorials/oss-mount/image-20260313162423554.png)

![确认卸载](/img/practical-tutorials/oss-mount/image-20260313162444724.png)

也可通过命令行方式卸载：

```bash
umount /oss挂载地址
```

![命令行卸载效果](/img/practical-tutorials/oss-mount/image-20260313162826230.png)
