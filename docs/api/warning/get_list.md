---
sidebar_position: 1
title: get_list
description: 获取安全扫描结果列表
---

# get_list / get_result / get_scan_bar

获取服务器的安全漏洞扫描结果。

- **路由**：`POST /warning`

## get_list — 扫描结果

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_list` |

返回 `security` 数组，每项包含漏洞标题、检测模块名、描述。

## get_scan_bar — 扫描进度

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": "检测完成", "percentage": 100, "count": 19, "score": 62}
```

## get_tmp_result — 最近结果

同 get_list 格式，额外包含 `check_time` 字段。

## set_scan_categories — 设置扫描类别

保持当前扫描配置。
