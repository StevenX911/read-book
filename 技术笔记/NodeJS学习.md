#### NodeJS

官方文档： http://nodejs.cn/    https://nodejs.org/zh-cn/

视频： https://www.bilibili.com/video/BV1bs411E7pD

- 调试node源代码
- 模块规范——commonjs规范/esmodule规范
- 模块加载: require
- Node调试: inspector
- dump分析: coredump与heapdump
- Node事件循环: event loop
- node事件: events
- node进程与线程
  - process
  - child_process
  - cluster
  - worker_threads
- 核心服务器接口模块，如os/fs/path/net/http/dns等
- 各种Web框架: express/koa/egg/nextjs
- 工具使用：babel、webpack、eslint
- 自定开发cli
- 深入c/c++

####  模块与规范
- [CommonJS规范](https://javascript.ruanyifeng.com/nodejs/module.html)
- 模块加载官方说明
  - cjs：https://nodejs.org/dist/latest-v14.x/docs/api/modules.html
  - esm：https://nodejs.org/dist/latest-v14.x/docs/api/esm.html
- [从模块加载开始——详解require](https://zhuanlan.zhihu.com/p/35238127)
- [从模块加载开始——其它](https://www.nodejs.red/#/nodejs/module)
- [JS模块化发展历程](https://zhuanlan.zhihu.com/p/265632724)

#### event loop
- [官方说明](https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/)
- [node中的Event Loop](https://juejin.cn/post/6844903678097227783)
- [event-loops规范](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [一篇文章教会你Event loop——浏览器和Node](https://segmentfault.com/a/1190000013861128)
- [Node 定时器详解](http://www.ruanyifeng.com/blog/2018/02/node-event-loop.html)

#### web框架
- [如何更好地理解中间件和洋葱模型](https://juejin.cn/post/6890259747866411022)

- [node项目的架构](https://www.nodejs.red/#/nodejs/translate/bulletproof-node.js-project-architecture)

#### node源码解读
- [Nodejs源码解读](https://github.com/theanarkh/understand-nodejs)

我想大部分同学和我一样，学习node过程中也在使用着node做着一些生产应用，这就好比你刚上学字还没有认得几个，老师就让你写作文，你只能一边自学，然后一边修改着你写的东西。

```shell
   ┌───────────────────────────┐
┌─>│           timers          │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks     │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       idle, prepare       │
│  └─────────────┬─────────────┘      ┌───────────────┐
│  ┌─────────────┴─────────────┐      │   incoming:   │
│  │           poll            │<─────┤  connections, │
│  └─────────────┬─────────────┘      │   data, etc.  │
│  ┌─────────────┴─────────────┐      └───────────────┘
│  │           check           │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
└──┤      close callbacks      │
   └───────────────────────────┘
```



egg.js mvc

https://blog.csdn.net/Tyro_java/article/details/105220858

#### Node源码安装步骤

```sh
# 不折腾了，直接用nvm吧
1. 下载指定版本源代码
2. 编译
3. 安装 (需要sudo)
4. 修改npm registry (指定国内安装源)
5. 修改npm prefix (~/.npm-global)
6. 添加PATH (将~/.npm-global/bin添加至PATH )

# 重新安装时，重复1/2/3步骤，删除~/.npm-global后并重新添加文件夹，检查4/5/6是否正确
```

