- UI之HTML：https://juejin.cn/post/6905294475539513352
- UI之CSS： https://juejin.cn/post/6905539198107942919
- Javascript(上): https://juejin.cn/post/6940945178899251230
- Javascript(下): https://juejin.cn/post/6941194115392634888
- JS中的this：https://www.ruanyifeng.com/blog/2018/06/javascript-this.html
- REACT(上): https://juejin.cn/post/6941546135827775525
- REACT(下): https://juejin.cn/post/6940942549305524238
- 浏览器原理: https://juejin.cn/post/6916157109906341902/
- 前端性能篇: https://juejin.cn/post/6941278592215515143
  - [requestIdleCallback用法及其副作用](https://zhuanlan.zhihu.com/p/60189423)
  - [requestAnimationFrame用法](https://zhuanlan.zhihu.com/p/135937034)
- 网络通信篇: https://juejin.cn/post/6908327746473033741



简历相关的八股文——前端三大**递进提效**解决方案：

==> **功能开发** (页面制作/前端交互/  **HTML**&**CSS**&**JS**)

==> **工程化** (脚手架/代码规范/单元测试/自动化测试/集成部署/ **TS**&**Nodejs**&**React**&Webpack&Babel&ESLint) 

==> **平台化**（低代码引擎与低代码平台 / 组件配置平台/  **规范**&**协议**&**架构**&**生态**）

==> 下一个方向是？开源？架构？全栈？



微前端——qiankun （**小而美**）

- 背景：拆解巨石应用(子业务较为独立)，解决代码耦合、发布冲突等问题，提高迭代效率
- 沙箱：css沙箱 + js沙箱
- https://juejin.cn/post/7069566144750813197
- https://qiankun.umijs.org/zh/guide
- https://gitee.com/ggpan/qiankun-base
- https://www.zhihu.com/zvideo/1406977488342429696

低代码——low-code/no-code （**大而全**）

- 背景：解决offline开发中的重复CRUD劳动，提供基于**数据模型**驱动的低代码解决方案
- 核心价值：降本增效 + 角色赋能
- 设计原则：协议先行 + 最小内核 + 最强生态
- 自下而上：协议 - 引擎 - 生态 -  平台
- 引擎生态 = 物料 + 设计器 + 插件（看着很美，实际无法应对技术框架的升级/业务的快速迭代）
- UIPaaS：低代码平台孵化器
- 阿里这套过于臃肿，我们需要模块化各个部分（组合出低代码引擎，同时支持**独立升级**）
- https://developer.aliyun.com/article/855787
- https://segmentfault.com/u/alibabawenyujishu
- https://www.processon.com/view/link/6214ae3d0e3e74097fe31e51
- https://www.zhihu.com/people/song-ling-92-97 快搭科技

组件配置化平台——comp-config   （**小而美**）

- 背景：同一个组件被不同的页面接入，基于业务场景展示不同的交互，同时需要收集使用数据以及支持AB测试
- 前端组件模块 vs 后端中间件
- https://www.tripfe.cn/basic-components-and-business-components/
- https://www.pipipi.net/12575.html



以下知识点需要重复学习（每周至少一个）

Web Storage

- https://developer.mozilla.org/zh-CN/docs/Web/API/Storage_API
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API

requestAnimationFrame

- https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestAnimationFrame

requestIdleCallback

- https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestIdleCallback

Web Worker

- https://www.bilibili.com/video/BV1LK4y1V7LS
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API

WebRTC

- https://www.bilibili.com/video/BV1bJ411Q78c
- https://developer.mozilla.org/zh-CN/docs/Web/API/WebRTC_API

WebSocket

- https://www.bilibili.com/video/BV1uP4y1b7Tn
- https://developer.mozilla.org/zh-CN/docs/Web/API/WebSocket

WebAssembly

- https://www.bilibili.com/video/BV13i4y1n74s
- https://developer.mozilla.org/zh-CN/docs/WebAssembly
