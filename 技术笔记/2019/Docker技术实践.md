# Docker技术实践

#### 与OpenStack、Apache Hadoop对比
https://trends.google.com/trends/explore?date=today%205-y&q=%2Fm%2F0wkcjgj,%2Fm%2F0cm87w_,%2Fm%2F0fdjtq

#### 建议教程
http://www.ruanyifeng.com/blog/2018/02/docker-tutorial.html 
https://fangyeqing.github.io/2016/11/04/druid.io%E5%8F%AF%E8%A7%86%E5%8C%96%E8%B0%83%E7%A0%94/ 
https://superset.incubator.apache.org/installation.html 
https://www.jianshu.com/p/1d6bb611ebbb
https://yq.aliyun.com/articles/633436
https://superset.incubator.apache.org/index.html
http://git.dev.sh.ctripcorp.com/buildtest/docker-multi-stage/blob/master/Dockerfile
http://www.cnblogs.com/shoufengwei/p/7247403.html 入门教程
https://tonybai.com/2016/02/26/deploy-a-private-docker-registry/  部署私有registry

#### 问题记录
1. 官方镜像及github星最多的镜像都是基于ubuntu的，公司内网是centos
2. 运行环境需要python3.6+
3. 生产发布过程，镜像打包不能访问外网，下载安装包
4. 公司内网安装源缺失
5. 离线包如何安装
6. 如何制作镜像？公司基础镜像位置http://hub.cloud.ctripcorp.com 
7. 如何解决离线包安装？发布系统打包时，无法访问外网
8. 如何上传到公司Docker仓库？
9. 如何配置环境变量？FAT/UAT/PROD    PAAS_ENV 
10. 自维护机器生产如何运维？

#### 镜像制作
```shell
docker image build -t base_superset .
docker image build -t ibu_superset .
```

#### Tag：为镜像打上标签
```shell
docker tag 750f884589ba hub.cloud.ctripcorp.com/ibu-base/base_superset:0.0.3
```

#### Push：推送到公司仓库
```shell
docker push hub.cloud.ctripcorp.com/ibu-base/ibu_superset:0.0.2 
```

#### 启动容器
```shell
docker run --rm -p 8001:3011 -it --entrypoint bash i18n-js-sdk
docker run --rm -p 8089:80 -it ibu_superset

# 进入容器bash
docker container exec -it [containerID] /bin/bash
docker container exec -it 85e8e2654436 /bin/bash

# 批量删除Container
docker rm -v $(docker ps -aq -f status=exited)

# 批量删除Volume
docker volume rm $(docker volume ls -q)
```

#### Superset二次开发
https://zhuanlan.zhihu.com/p/35255207
https://fangyeqing.github.io/2017/03/04/superset%E5%BC%80%E5%8F%91%E7%8E%AF%E5%A2%83%E6%90%AD%E5%BB%BA/

#### 生产部署README
修改 superset/bin/superset： python —> python3
修改 superset/cli.py : python —> python3

修改superset/config.py：直接用master文件覆盖
增加superset/custom_sso_security_manager.py：直接用master文件

修改superset/assets/package.json：
去除cypress（原因：这鬼东西安装太慢了）

制作父镜像，配置基础环境，安装依赖包
FROM hub.cloud.ctripcorp.com/dockerservice/python36_centos7_base_dockerservice:prod

#### Install superset dependencies
```shell
#https://superset.incubator.apache.org/installation.html#os-dependencies
RUN yum upgrade python-setuptools
RUN yum install -y gcc gcc-c++ libffi-devel python-devel python-pip python-wheel openssl-devel libsasl2-devel openldap-devel
# 公司内网没有该包
# RUN yum install -y python36u-devel
# 安装离线包
COPY pkgs/python36u-devel-3.6.5-1.ius.centos7.x86_64.rpm .
RUN rpm -ivh python36u-devel-3.6.5-1.ius.centos7.x86_64.rpm
COPY requirements.txt .
COPY requirements-dev.txt .
RUN pip3.6 install -r requirements.txt -r requirements-dev.txt \
    && rm -rf /root/.cache/pip
```

#### 修改Dockerfile
```
FROM hub.cloud.ctripcorp.com/ibu-base/base_superset:0.0.2
RUN useradd --user-group --create-home --no-log-init --shell /bin/bash work
WORKDIR /home/work
COPY superset superset
ENV PATH=/home/work/superset/bin:$PATH \
    PYTHONPATH=/home/work/superset/:$PYTHONPATH
COPY docker-entrypoint.sh /opt/container/entrypoint.d/
```

#### 修改 .gitignore
```shell
# dist
# *.entry.js
# *.js.map
# ./Dockerfile
# ./docker-build.sh
# ./docker-compose.yml
# ./docker-entrypoint.sh
# ./docker-init.sh

# 修改 .dockerignore
**/__pycache__/
**/.mypy_cache
**/.pytest_cache
**/.tox
**/.vscode
**/.idea
**/.coverage
**/.DS_Store
**/.eggs
**/.python-version
**/*.egg-info
**/*.bak
**/*.db
**/*.pyc
**/*.sqllite
**/*.swp
tests/
docs/
install/
superset/assets/node_modules/
superset/assets/cypress/
superset/assets/coverage/

## centos7 install tmux
yum install -y tmux
```


## 《自定义Docker镜像，玩转Superset》

#### 前言
本篇记录了我用自定义Docker镜像在公司生产环境部署Superset的过程，中间踩了一些坑，在这里分享给大家，希望对各位有所帮助。

#### 什么是Docker
概念不细说，推荐给位去阅读阮一峰老师的教程，对着教程动手实践一边，对Docker就算入门了，下面是链接：
http://www.ruanyifeng.com/blog/2018/02/docker-tutorial.html 
http://www.ruanyifeng.com/blog/2018/02/docker-wordpress-tutorial.html
http://www.ruanyifeng.com/blog/2018/02/nginx-docker.html

#### 什么是Superset
> 引用superset官方说明

#### 基于Docker部署Superset
聪明的同学一定已经开始Google了或者使用下面的命令搜索superset，然后很容易找一个Star很多的Docker镜像，愉快地部署起来
```shell
docker search superset
```

但是很快我遇到第一个问题：amancevice/superseet是基于ubuntu的镜像，公司提供的基础镜像是基于centos的，大公司一般都会要求业务自定义的镜像必须继承自公司的base镜像，所以我只能放弃该镜像，另寻它路，网络搜索一圈，发现大部分的教程基本也是基于此给出的，有些无奈

最后只能使出终极杀手锏：自己动手，丰衣足食。

- 制作基础镜像
- 如何做？为何做？

#### 国内网络安装源是个大坑
作为一个码农，自备梯子上网是基本的生存技能，但是即便有了梯子，隔着千山万水的访问依然慢的让我直接想拍碎显示屏了，这里提供两个解决方案：
1 离线安装，把依赖的包全部下载本地，通过rpm安装（非常推荐此法，后面解释）
2 使用镜像源，推荐阿里云镜像站，如果你公司有自己的私有源，那么我要恭喜你，你所在的公司是个技术不错的好公司（嗯，我公司是有的，^_^）

#### Docker版本不一致
￼
修改数据库链接，跳过官方demo初始化

将Superset跑起来

#### 总结
1. 使用Docker之后，我发现它几乎现代程序员的一项必备技能，相信各位一定会喜欢上它
2. 在大数据火爆的今天，数据可视化是每个公司必备的需求，希望大家可以试一试Superset
3. 目前我们团队正在基于Superset做二次研发，后续也会将踩坑的过程分享出来