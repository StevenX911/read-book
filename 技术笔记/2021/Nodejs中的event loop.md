# Nodejs中的event loop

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

Phase

Maximum callbacks



参考文档

https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/

https://juejin.cn/post/6844903678097227783

https://html.spec.whatwg.org/multipage/webappapis.html#event-loops

一篇文章教会你Event loop——浏览器和Node
https://segmentfault.com/a/1190000013861128

Node 定时器详解
http://www.ruanyifeng.com/blog/2018/02/node-event-loop.html