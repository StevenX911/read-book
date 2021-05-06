**标准**：event loop标准是定义在html规范中的

**实现**：nodejs实现与chrome实现，注意不是js引擎实现

**两种task**：Task与MicroTask，注意没有宏任务(MacroTask)的说法， Task的实现交给浏览器或Node，MicroTask则交给JS引擎，如V8

**Timer**：时间精度，从源码看，window上精度较低，只能～15.5ms

从Chrome源码看浏览器的事件机制【偏C++，了解即可】
https://zhuanlan.zhihu.com/p/25095179

一篇文章教会你Event loop——浏览器和Node
https://segmentfault.com/a/1190000013861128

Node 定时器详解
http://www.ruanyifeng.com/blog/2018/02/node-event-loop.html