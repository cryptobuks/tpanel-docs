---
sidebar_position: 9
title: 如何修复宝塔面板
description: 介绍宝塔面板（BT Panel）10.0 出现面板打不开、服务异常、插件报错等问题时的修复脚本与手动恢复步骤，适用于 Linux 与 Windows 面板。
keywords: [宝塔面板, BT Panel, 10.0, 面板修复, 面板报错, 服务异常]
tags: [故障排查, 运维]
---
# 如何修复面板
## 操作场景
如在使用面板过程中遇到异常情况，可尝试以下方法进行修复。

## 操作步骤

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="方式一" label="方式一" default>
  :::info[说明]
  如您的面板已无法正常登录，请尝试方式二
  :::
  1.登录宝塔面板后，在首页右上角点击`修复`按钮。

  ![修复面板](/img/lts-panel-fix-button.png)

  2.在弹出的对话框中点击`继续修复`按钮。

  ![修复面板](/img/lts-panel-fix-panel.png)

  3.等待修复完成。

  ![修复面板](/img/lts-panel-fix-success.png)
  </TabItem>
  <TabItem value="方式二" label="方式二">
   1. 将当前`Python`环境做备份操作
   ```bash
   mv /www/server/panel/pyenv/ /www/backup/pyenv_backup
   ```
   2. 重新执行更新命令，重新安装面板使用的python环境，此操作不会对您的网站、数据库等造成影响，仅仅是针对面板使用的环境修复。
   ```
   curl https://download.bt.cn/install/update_panel.sh|bash
   ```
  </TabItem>
</Tabs>