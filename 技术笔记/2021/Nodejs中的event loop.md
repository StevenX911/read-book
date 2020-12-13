# Node之事件循环

## 模型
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

## 参考文档
- [官方说明](https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/)
- [node中的Event Loop](https://juejin.cn/post/6844903678097227783)
- [event-loops HTML规范](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [一篇文章教会你Event loop——浏览器和Node](https://segmentfault.com/a/1190000013861128)
- [Node 定时器详解——阮一峰](http://www.ruanyifeng.com/blog/2018/02/node-event-loop.html)

