---
sidebar_position: 1
title: completion_tool_status
description: 获取/设置 SSH 终端配置（补全、主题、AI Shell）
---

# completion_tool_status

获取或设置 Web SSH 终端的配置，包括命令补全、终端主题、AI Shell 等。

- **路由**：`POST /xterm`

## completion_tool_status — 获取配置

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `completion_tool_status` |

### 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| terminal_theme | Boolean | 是否使用终端主题 |
| use_completion | Boolean | 是否使用命令补全 |
| ai_shell | Boolean | 是否开启 AI Shell |
| ai_shell_analyze | Boolean | 是否开启 AI 分析 |

### 示例

```json
{"terminal_theme": false, "use_completion": false, "ai_shell": false, "ai_shell_analyze": false}
```

## set_completion_tool_status — 设置

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `set_completion_tool_status` |

```json
{"status": true, "msg": "关闭成功"}
```

## set_terminal_theme — 设置主题

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `set_terminal_theme` |

## set_ai_shell_status — AI Shell 开关

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `set_ai_shell_status` |

## get_host_list / get_command_list

获取 SSH 主机列表和命令历史。

返回空数组表示无已保存的主机/命令。
