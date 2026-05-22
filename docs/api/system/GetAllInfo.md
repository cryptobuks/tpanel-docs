---
sidebar_position: 10
title: GetAllInfo
description: 获取系统全部信息概览（CPU、内存、负载、网络、磁盘）
---

# GetAllInfo

聚合返回系统全部信息概览。

- **路由**：`POST /system`
- **action**：`GetAllInfo`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetAllInfo` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| load_average | Object | 负载信息（同 GetLoadAverage） |
| title | String | 面板标题 |
| network | Object | 网络流量（同 GetNetWorkApi） |
| cpu | Array | CPU 信息（同 GetCpuInfo） |
| time | String | 系统运行时间 |
| system | String | 操作系统版本 |
| mem | Object | 内存信息（同 GetMemInfo） |
| version | String | 面板版本 |
| iostat | Object | 磁盘 IO 信息 |
| disk | Array | 磁盘分区信息 |

## 示例

### 响应

```json
{
    "load_average": {"one": 0.15, "five": 0.08, "fifteen": 0.02, "max": 4, "limit": 4, "safe": 3.0},
    "title": "宝塔面板",
    "network": {"upTotal": 1000000, "downTotal": 5000000, "up": 10.5, "down": 50.2},
    "cpu": [12.5, 2, [15.0, 10.0], "Intel...", 1, 1],
    "time": "0分钟",
    "system": "Debian GNU/Linux 13 x86_64(Py3.7.16)",
    "mem": {"memTotal": 3901, "memFree": 2918, "memRealUsed": 623},
    "version": "11.7.0"
}
```
