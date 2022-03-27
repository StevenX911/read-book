#### Mongodb

教程：https://www.runoob.com/mongodb/mongodb-tutorial.html

Mongoose  https://mongoosejs.com/

视频：https://www.bilibili.com/video/BV18s411E78K

- 启动命令

```shell
# 安装
brew tap mongodb/brew
brew install mongodb-community@4.4
# 启动
brew services start mongodb-community@4.4
# 停止
brew services stop mongodb-community@4.4
# 后台进程
mongod --config /usr/local/etc/mongod.conf --fork
```



- 常用命令

```shell
# 进入mongo
mongo

# 显示dbs
show dbs

# 切换dbs
use mmjpg

# 显示collections
show collections

# 查询数据
db.image.find()
db.image.find().pretty()

```

