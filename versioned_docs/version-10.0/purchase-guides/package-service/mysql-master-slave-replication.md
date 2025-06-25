---
sidebar_position: 7
description: 使用GTID方式轻松实现MySQL主从复制
---
# MySQL主从复制
采用GTID方式进行主从复制，保证主库数据库损坏的时候，从库可以通过修改简单的配置立马替换到主库，保证业务的正常运行。

![MySQL主从复制](/img/20240911164135.png)