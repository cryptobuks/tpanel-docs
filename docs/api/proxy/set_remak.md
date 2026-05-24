---
sidebar_position: 13
title: set_remak
description: 设置反向代理站点备注
---

# set_remak

:::caution 注意
方法名拼写为 `set_remak`（非 remark）。
:::

设置反向代理站点的备注信息。

- **路由**：`POST /mod/proxy/com/set_remak/stype`
- **action**：`set_remak`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |
| id | 是 | int | 站点 ID |
| remark | 否 | string | 备注内容 |

## 示例

### 请求
```bash
curl -X POST ".../mod/proxy/com/set_remak/stype" \
  -d "site_name=example.com&id=24&remark=API文档测试备注"
```

### 响应
```json
{"code": 0, "status": true, "msg": "修改成功"}
```
