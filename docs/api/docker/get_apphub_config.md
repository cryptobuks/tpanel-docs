---
sidebar_position: 24
title: get_apphub_config
description: 获取 Docker 应用商店的 Git 配置
---

# get_apphub_config

获取 Docker 应用商店的 Git 仓库配置信息。

- **路由**：`POST /mod/docker/com/get_apphub_config/stype`

## 示例

```json
{"code": 0, "status": true, "data": {"git_config": {"git_url": "", "git_branch": "main"}}}
```
