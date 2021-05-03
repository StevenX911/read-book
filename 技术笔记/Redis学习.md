#### Redis学习

\- 安装：

源码安装5.0 https://redis.io/download

\- 启动： 

```shell
cd /root/redis5/bin/

./redis-server  redis.conf              #启动

./redis-cli                             #命令行cli

redis-cli -h 127.0.0.1 -p 6379 shutdown #停止服务

./redis-server redis_6379.config        #启动服务
```

\- 常用命令

```shell
flushdb 

flushall 

get key

keys *

dbsize
```

