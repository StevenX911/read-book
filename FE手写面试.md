## 面试手写代码题

> 面试时突击练两遍即可

学习方法：按标记学习，每天复习一个，重复练习

1. 模拟实现**apply**： Function.prototype.myapply = function (context, arr) {} ♥️♥️ ➕1
2. 模拟实现**call**: Function.prototype.mycall = function mycall(context) {} ♥️♥️ ➕1
3. 模拟实现**bind**: Function.prototype.mybind = function (context) {} ➕1
4. 实现**ES5**继承: function inherit(SubType, SupType){} ♥️
5. 模拟实现**new**: function mynew() {}
6. 模拟实现**create**: Object.myCreate = function(proto) {}
7. 模拟实现**instanceof**: function myInstanceof(target, origin) {}
8. 函数**currying**: function currying(fn, length) {} ♥️ ➕1【**高级人才要求**】
9. 防抖**debounce**: function debounce(fn, wait = 50) {} ♥️♥️♥️
10. 节流**throttle**: function throttle(fn, wait = 50) {} ♥️♥️♥️
11. 对象**深浅 copy**: function shallowCopy(source) {} function deepCopy(source) {} ♥️♥️♥️ ➕1
12. Promise 之**all**: Promise.all = function(ps) {} ♥️
13. Promise 之**race**: Promise.race = function(ps) {}♥️
14. Promise 之**any**: Promise.any = function(ps){}♥️
15. Array 之**flat**: Array.prototype.myflat = function(){}
16. Array 之**map**: Array.prototype.mymap = function(callbackfn, thisArg){}
17. Array 之**filter**: Array.prototype.myfilter = function(callbackfn, thisArg){}
18. Array 之**reduce**: Array.prototype.reduce = function(callbackfn, initialValue){}
19. String 之**trim**: String.prototype.trim = function(){}
20. Number 之**千分位**: function thousandth(str){}
21. 实现 dom**事件委托**: function delegate(element, eventType, selector, fn) {} ♥️♥️
22. 实现 div**元素拖拽**: (function drag() {})()
23. 实现**Event-BUS**事件模型：event-bus ♥️♥️ 【**高级人才要求**】
24. 实现**发布-订阅**模型：EventEmitter/Event ♥️♥️ 【**高级人才要求**】
25. **排序**算法： (1) 插入｜(2)希尔｜(3)冒泡｜(4)快速｜(5)选择｜(6)堆排序｜(7)归并 ♥️♥️♥️ +1
26. DOM 树操作：Tree 转数组**bfs**: function bfs(){} ♥️♥️♥️ +1
27. DOM 树操作：Tree 转数组**dfs**: function dfs(){} ♥️♥️♥️ +1
28. DOM 树操作：数组转**Tree**: function arrayToTree(items) {} ♥️♥️
29. **Promise**应用：实现**延时 sleep**: function sleep(){} ♥️♥️
30. **Promise**应用: 封装**ajax**: function myajax(){} ♥️♥️♥️
31. **Promise**应用: 实现异步并发任务队列 ♥️♥️ 【**高级人才要求**】+1
32. ~~手动实现**jsonp**: window.$jsonp = function(){}♥️♥️~~

专题 1: 闭包的应用 ♥️♥️♥️

专题 2: this 绑定与作用域链 ♥️

专题 3: Promise 的应用 ♥️♥️

专题 4: DOM 树操作算法 ♥️♥️♥️

专题 5: CSS 布局 ♥️♥️♥️

专题 6: CSS 定位 ♥️♥️

专题 7: CSS 动画 ♥️♥️

专题 8: 正则表达式（用途：快速有效 I/O 提取数据中的文本）

> 参考 1: http://www.conardli.top/docs/JavaScript/
>
> 参考 2: https://www.muyiy.cn/
>
> 参考 3: https://juejin.cn/post/6855129007852093453 21 题
>
> 参考 4: https://juejin.cn/post/6861376131615227912 dfs/bfs 应用
>
> 参考 5: https://juejin.cn/post/6844903599768600589 前端 dfs/bfs 应用
>
> 参考 6: https://juejin.cn/post/6844903894288433159 前端 dfs/bfs 应用
>
> 参考 7: https://www.jianshu.com/p/b4d8085e84bd 前端 dfs/bfs 应用
>
> 参考 8:https://juejin.cn/post/6945319439772434469 Promise A+规范手写
>
> 参考 9:https://www.bilibili.com/video/BV1ar4y1D71o Promise A+规范手写
>
> 参考 10: https://www.bilibili.com/video/BV1GA411x7z1 Promise A+规范手写
>
> 参考 11: https://www.ruanyifeng.com/blog/2018/06/javascript-this.html JS 中的 this
>
> 参考 12: https://www.cnblogs.com/wumengcheng/p/14919570.html html/css 面试
