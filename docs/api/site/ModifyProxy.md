---
sidebar_position: 87
title: ModifyProxy
description: 修改已有的反向代理规则
---

# ModifyProxy

修改指定网站已有反向代理的目标 URL、缓存等配置。**需先用 CreateProxy 创建代理**。

- **路由**：`POST /site`
- **action**：`ModifyProxy`

## 输入参数

同 [CreateProxy](./CreateProxy.md)，额外要求 `proxyname` 匹配已有代理名称。

`type` 含义有所不同：
- `"1"` — 修改代理配置（目标 URL、目录、缓存等）
- `"0"` — 切换代理类型/关闭

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 修改成功 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=ModifyProxy&sitename=testapi.bt.local&proxyname=api_proxy&proxydir=/api&proxysite=http://127.0.0.1:9099&type=1&cache=0&cachetime=0&todomain=testapi.bt.local&subfilter=[{"sub1":"","sub2":""},{"sub1":"","sub2":""},{"sub1":"","sub2":""}]&advanced=0
```

### 响应

```json
{"status": true, "msg": "修改成功"}
```

## 相关接口

- [CreateProxy](./CreateProxy.md) — 创建代理
- [GetProxyList](./GetProxyList.md) — 查询代理列表
