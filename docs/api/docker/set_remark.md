---
sidebar_position: 19
title: set_remark
description: 设置 Docker 镜像仓库的备注
---

# set_remark

修改已配置的 Docker Registry 的备注信息。

- **路由**：`GET /btdocker/registry/set_remark`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| id | 是 | Integer | 仓库 ID |
| ps | 是 | String | 备注内容 |

## 示例

```json
{"status": true, "msg": "设置成功！"}
```
