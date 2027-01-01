# 技术笔记（浓缩整合版）

> 本文整合自仓库 `技术笔记/` 目录全部笔记及根目录 FE 系列、Postgraduate、阿里云服务器等文件，共 66 篇（另 `2021/shell/8_4.md` 为空文件）。每篇浓缩为一节，原文图片引用已移除。

## 总目录

**JavaScript 核心**
- Function 与 Object 的探讨（原型链本质）
- 从运行时角度理解 JS 闭包
- 闭包中的变量存在哪里
- 一句有趣的 JS 代码（call.bind 与防原型污染）
- ES5 与 ES6 面向对象编程浅谈
- ES6 是真的省：空间与时间
- JS 十大取整方法
- JS 中的错误处理
- JS 设计模式概述
- TS 的优势及与 ES6 的对比
- JavaScript 学习资料索引

**CSS / HTML**
- CSS 动画形成原理（requestAnimationFrame）
- 像素与分辨率
- CSS 学习索引
- HTML 学习索引

**React 与框架**
- React 学习索引
- 前端框架面试题（React 系）
- Hybrid-App 开发

**Node.js**
- NodeJS 学习索引
- Nodejs 应用生产环境远程调试

**Event Loop**
- 浏览器中的 Event Loop
- Node.js 中的 Event Loop
- Event Loop 要点速记

**数据库与中间件**
- MongoDB / MySQL / Redis 速查
- MQ 消息队列对比

**工程化与工具**
- Docker 技术实践（Superset 部署）
- nginx 自签名证书配置 HTTPS
- GitHub 回退代码到历史版本
- 常用命令备注速查
- 工具积累（软件清单）
- VSCode 无代码提示解决办法
- Mac/Linux 自定义终端欢迎界面
- Chrome 禁止自动更新与多版本安装
- xTrace：屏蔽追踪脚本的 Chrome 插件
- 全栈学习路线图

**面试手写代码系列（FE）**
- FE 手写面试：手写代码题清单
- FE 手写算法：数据结构与算法计划
- FE 手写模式：23 种设计模式
- FE 手写 JSTS / CSS / Clang：学习计划
- FE 面试八股文（微前端 / 低代码 / 组件配置化）
- FE 前端工程与工程化工具
- 前端基础面试题
- 前端英语 / 后端 / 算法面试题（合并）

**Mac / 服务器 / 运维**
- 搭建家庭服务器（含 Docker 部署脚本）
- OSX 修改 SSH / VNC 端口
- OSX 进程杀不死的解决（launchd）
- Ubuntu 搭建 shadowsocks 服务
- 阿里云服务器

**其他**
- 研究生考试（非全）备考
- 2020 年终总结
- 个人简历（中/英）
- 个人项目与尚硅谷课程索引
- C 语言学习索引

---

# JavaScript 核心

## Function 与 Object 的探讨（原型链本质）

核心问题：`Object.prototype instanceof Object` 为何是 `false`？到底先有 Function 还是先有 Object？

关键结论：

- `new A()` 的过程：创建空对象 → `a.__proto__` 指向 `A.prototype` → 执行 A 并把 this 指向该对象（无 return 则返回 this）。
- `instanceof` 的本质：检查左侧对象的 `__proto__` 链上是否存在右侧的 `prototype`。
- 所有内置类型（Date/RegExp/Number/Array/Error…）都是 Function 的实例：它们的 `__proto__` 均指向 `Function.prototype`。
- 所有函数的 `prototype` 对象（如 `Date.prototype`）的 `__proto__` 均指向 `Object.prototype`。
- **`Object.prototype` 是原型链的尽头**：它是唯一没有 `[[Prototype]]`（`__proto__` 为 null）的对象，所以 `Object.prototype instanceof Object === false`。
- `Function.prototype` 是特殊的：typeof 为 `function`（其他类型的 prototype 都是 object），且 `Function.__proto__ === Function.prototype`，它的 `__proto__` 又指向 `Object.prototype`。
- 等级关系：大王 `Object.prototype`（链头），二王 `Function.prototype`（所有类型的 `__proto__` 指向它），其余皆小弟。
- `typeof Object.prototype === 'object'` 不代表它是 Object 实例——typeof 得到的 object 可能是底层内部数据结构（含 null），真正的类型要看内部 `[[Class]]` 属性（用 `Object.prototype.toString.call()` 获取）。

摸底自测（`function F(){}; var o = {};`）：`typeof F.prototype` → object；`typeof o.prototype` → undefined；`typeof F.__proto__` → function；`typeof o.__proto__` → object；`typeof Object/Function` → function；`typeof Function.prototype` → function；`Object.__proto__ === Function.prototype` → true。

## 从运行时角度理解 JS 闭包

MDN 定义：函数与其词法环境（lexical environment）的引用捆绑在一起的组合；JS 中每创建一个函数，闭包就同时被创建。

通过 Chrome DevTools 断点观察 Scope 面板验证：

```js
function makeFunc() {
    var name = "StevenX911";
    function displayName() { console.log(name); }
    return displayName;
}
var myFunc = makeFunc();
myFunc(); // 断点处可见 Scope -> Closure (makeFunc)
```

闭包在内部函数**执行时**位于其作用域链上。

经典面试题（`for(var i...){ setTimeout(()=>console.log(i)) }` 输出 10 个 10）的两种改进：

1. `var` 改 `let`，利用块级作用域；
2. 用立即执行函数（IIFE）形成新闭包，把 `i` 作为参数传入。

结论：闭包可以嵌套；形成闭包的函数不必具名（匿名函数亦可）。应用：包装私有变量/方法、回调函数（含异步）、柯里化。

## 闭包中的变量存在哪里

用 heapdump（Chrome DevTools → Memory → Take heap snapshot）验证：

- 闭包引用的变量**存放在堆（heap）中**（用 1MB 字符串验证，快照中可见）。
- 闭包**只捕获被引用到的变量**：父函数中定义但未被子函数引用的变量不会进入闭包（heapdump 大小不变）。
- 内存泄漏重灾区：外部（全局）变量持有闭包引用 + 定时器/事件回调反复触发，会导致 JS Heap 持续增长。解决：把内存分配（new）放到闭包外，或用完置 null。

```js
var funs = [];
setInterval(function(){ funs.push(getVar()); }, 1000); // 泄漏示例
function getVar(){
    var arr = new Array(1000000);
    return function(){ console.log(arr); }
}
```

## 一句有趣的 JS 代码（call.bind 与防原型污染）

框架源码中常见：

```js
var toStr1 = Function.prototype.call.bind(Object.prototype.toString);
```

它与 `obj => Object.prototype.toString.call(obj)` 功能相同（类型检测，返回 `"[object Object]"` 等），但前者能**防止原型污染**：若业务代码覆写了 `Object.prototype.toString`，后者会失效，前者仍然正确。

原理：bind 返回的函数形成闭包，在创建时就把 `Object.prototype.toString` 绑定为 `call` 的 this，后续对原型的覆写不影响已绑定的引用。

等价写法（理解原型链后）：`Function.call.bind(Object.prototype.toString)`，甚至 `(()=>{}).call.bind(Object.prototype.toString)`。

附 mycall/mybind/myapply 模拟实现要点：call/apply 借助 `context[fn] = this` 临时挂载再执行后 delete；bind 返回新函数并用 `fNOP` 中转原型（`fBound.prototype = new fNOP()`），使 `new fBound()` 时 this 指向实例。

## ES5 与 ES6 面向对象编程浅谈

ES5 继承核心（寄生组合式）：

```js
function _inherit(SubType, SuperType){
    SubType.prototype = Object.create(SuperType && SuperType.prototype, {
        constructor: { value: SubType, enumerable: false, writable: true, configurable: true }
    });
}
function SubType(name, age){
    SuperType.call(this, name); // 借用构造函数继承实例属性
    this.age = age;
}
_inherit(SubType, SuperType);
```

ES6 等价：`class SubType extends SuperType { constructor(name, age){ super(name); this.age = age; } }`。

静态方法：ES5 直接挂到构造函数上（`SuperType.staticFun = ...`，如 `Promise.all`）；ES6 用 `static` 关键字定义在类中。

## ES6 是真的省：空间与时间

从语言层面看 ES6 对代码体积的压缩（相对 ES5）：函数继承省约 75%，对象合并省约 50%，this 绑定（箭头函数实质是 bind 的语法简化）与 async/await（省 Promise polyfill 4KB+）也有可观收益。

生产部署 ES6 的实测数据（同一站点）：

| 版本 | Gzip 后 | 平均执行时间 |
| --- | --- | --- |
| ES2015+ | 21K | 172ms |
| ES5 | 43K | 367ms |

结论：ES6 不只是语法糖，代码传输体积与执行时间均明显优于 ES5；JS 天生依赖网络传输，每个字节都是成本。

## JS 十大取整方法

```js
parseInt("1.5555")   // 1，注意参数是 string，存在类型转换
(1.5555).toFixed(0)  // "1"，返回字符串
Math.ceil(1.5555)    // 2 向上取整
Math.floor(1.5555)   // 1 向下取整
Math.round(1.5555)   // 2 四舍五入
Math.trunc(1.5555)   // 1 舍弃小数
~~1.5555             // 1 双按位非（仅支持32位有符号整型）
1.5555 | 0           // 1 按位或
1.5555 ^ 0           // 1 按位异或
1.5555 << 0          // 1 左移0位
```

性能（Benchmark 实测）：位运算与 Math 函数最快（约 8 亿 ops/sec），parseInt 次之（约 2 亿），toFixed 最差（约 300 万，差两个数量级）。

## JS 中的错误处理

- 未处理的异常会中断程序执行；用 `try...catch` 捕获，`throw new Error(msg)` 抛出。
- 错误类型（可基于此封装）：Error（父类）、ReferenceError（变量不存在）、TypeError（类型不正确）、RangeError（值越界）、SyntaxError（语法错误）。
- 错误对象关键属性：`message`（错误信息）、`stack`（调用栈信息）。

## JS 设计模式概述

23 种设计模式分创建型、结构型、行为型三类；SOLID 可概括为"高内聚、低耦合"。设计模式本质是"封装变化"：创建型封装对象创建过程，结构型封装对象组合，行为型抽离对象行为。前端常见 9 种：

**工厂模式**（创建型）：简单工厂（静态方法创建单一对象）；工厂方法（把创建推迟到子类，用 `new.target` 禁止基类实例化 + Map 注册角色）；抽象工厂（返回类而非实例，创建产品簇）。场景：按权限生成不同用户。

**单例模式**：保证一个类只有一个实例。懒汉式（`static getInstance(){ if(!Single.instance) Single.instance = new Single(); return ... }`）调用时创建；饿汉式（`static instance = new Single()`）初始化即创建。场景：Redux/Vuex、window、全局缓存。

**原型模式**：`Object.create(existingObj)` 以已有对象为原型创建新对象，减少创建成本。

**装饰器模式**：高阶函数即最简单的装饰器；React HOC（`WrappedComponent => class extends React.Component {...}`）不改原组件添加能力。场景：ES7 装饰器、Vue mixins。

**适配器模式**：解决接口不兼容。典型如 axios 的 `getDefaultAdapter`：node 环境用 http adapter、浏览器用 xhr adapter，保证入参 config 与出参 Promise 一致。

**代理模式**：虚拟代理——图片预加载（先展示占位图，用 `new Image()` 加载完成后再替换 src）；缓存代理——缓存计算结果避免重复计算（闭包 + 参数 join 作 key）。

**策略模式**：用 Map 替代 if-else：

```js
const activity = new Map([
  ['pre', p => p * 0.95], ['onSale', p => p * 0.9], ['back', p => p * 0.85]
]);
const getPrice = (type, price) => activity.get(type)(price);
activity.set('newcomer', p => p * 0.7); // 扩展无需改原代码
```

**观察者 vs 发布-订阅**：观察者模式发布者直接通知订阅者（`Publisher.add/notify` + `Observer.update`）；发布-订阅多一个事件中心（如 Vue EventBus：`$bus.$on/$emit`），双方不直接联系。

**迭代器模式**：ES6 约定具备 `Symbol.iterator` 即可被 for...of 遍历；ES5 手动实现即维护 index 闭包，`next()` 返回 `{value, done}`。

## TS 的优势及与 ES6 的对比

静态类型检查利在两点：

1. **early fail**：类型不匹配在编译期即发现，对大型应用（测试分支难以全覆盖）价值最大；
2. **类型即注释**：大型应用方法众多、不可能每个函数都有文档，类型是重要的提示与约束。

工程价值：后端接口字段变更时，改 interface 重新编译即可定位所有出错点；rename 等重构在 TS 下安全可靠（静态语言几十年验证的能力）。

常见误解澄清：

- ESLint 检查的是代码规范，不是程序逻辑；
- 智能提示来自 TS 自带的 Language Service，并非 IDE 之功；
- TS 是"静态类型检查的弱类型"，不是强类型；
- TS 的 interface 是 Structural（鸭子类型），与 Java/C# 的 Nominal interface 不同；ES6 也有面向接口实践（如 `Symbol.iterator` 即实现 Iterable 接口）；
- TS 是 ES 的超集，target 设为 esnext 后剩下的才是 TS 的东西，不存在"两种完全不一样的开发模式"。

坑点：TS + 框架结合有大量细碎问题（d.ts、webpack 别名冲突、TS 替代 babel 失去按需加载插件等，建议 TS + Babel 组合）。适用场景：中大型长期维护项目、底层库/框架，且依赖的类库对 TS 支持良好；冷门框架或小项目可不用。

## JavaScript 学习资料索引

- 书：《JavaScript 高级程序设计》（红宝书）、《你不知道的 JS》（黄皮书）、阮一峰 ES6 教程。
- 算法：algorithm-visualizer.org（可视化）、trekhleb/javascript-algorithms（GitHub）；每种算法/数据结构要画思维导图 + 逻辑流程图。
- 吐槽：JS 隐藏特性（Object.defineProperty、原型操作等）易引发变量覆盖或原型污染，写好 JS 唯有"多写多记"。

---

# CSS / HTML

## CSS 动画形成原理（requestAnimationFrame）

- 屏幕绘制频率（如 60Hz）意味着每 16.7ms 刷新一次，人眼视觉停留效应使画面看起来连续。
- **setTimeout 做动画会丢帧卡顿**，两个原因：① 回调进异步队列，实际执行晚于设定时间；② 固定间隔与屏幕刷新步调不一致。例如 10ms 定时器 vs 16.7ms 刷新，中间某帧会被跳过（left 从 1px 直接跳 3px）。
- **rAF 由系统决定回调时机**，跟着屏幕绘制频率走，每次绘制间隔内只执行一次，不会丢帧。另有两大优势：CPU 节能（页面隐藏时停止渲染）；天然函数节流（resize/scroll 中每帧只执行一次）。

优雅降级 polyfill 要点：依次尝试 `requestAnimationFrame` → `webkit/moz` 前缀 → setTimeout 兜底（约 16ms），同时补齐 `cancelAnimationFrame`。

## 像素与分辨率

- 位图由像素组成，放大失真；矢量图由数学公式计算，任意放大不失真但难以表现丰富色彩。
- 分辨率 = 单位长度内像素数，以 ppi（像素/英寸）表示；分屏幕分辨率与图像分辨率。
- 图像缩放本质：超过 100% 放大时设备通过算法补足像素（色块变大），缩小时算法减少像素。
- 手机屏幕 PPI 按**对角线**尺寸计算，不是单位面积像素数。

## CSS 学习索引

- 布局三大流：普通流 / 浮动流 / 定位流；核心主题：盒模型、BFC、Flex、Grid。
- 选择器训练：flukeout.github.io；动画主题：过渡 / 动画 / 变形（平移、旋转、缩放）。
- 综合练习项目：github.com/bradtraversy/50projects50days。

## HTML 学习索引

以 MDN 文档为主；有意思的资源：ID/CLASS 命名统计（dev.opera.com）、HTML 语义化测试（gsnedders.html5.org）、渲染模式 Quirks Mode（维基）。

---

# React 与框架

## React 学习索引

- 路径：源码分类 → 重点攻克 → 代码调试 → 开发脚手架。
- 文档：react.docschina.org、redux.org.cn；调试：React-DevTools、Redux-DevTools。
- 选型参考：Vue 官方对比文档；redux-thunk vs redux-saga 对比文章。

## 前端框架面试题（React 系）

考察点清单：

- 模块与组件、模块化与组件化的概念区分。
- 生命周期（必考）：挂载时、setState 后、forceUpdate 后、父组件 render 后各触发哪些。
- setState 两种写法：对象式与函数式。
- 函数组件 vs 类组件：state/setState vs useState/useEffect/useRef/useMemo；Hook 解决了什么问题、如何实现状态共享（Hook 之前用 HOC/render props）。
- 组件通信：props、发布-订阅、集中管理（redux）、context。
- React-Router：history/hash 原理、push/replace 区别、三种传参（params/search/state）、编程式导航。
- Redux：store/action/reducer 概念；异步 action 用 redux-thunk 或 redux-saga（saga 为何用 generator 而非 async）；react-redux 的一般组件/容器组件划分。
- 生态：mobx、Rxjs；工具库 axios、lodash；脚手架 webpack/CRA/dva/umi；单测 mocha/jest/nyc。

## Hybrid-App 开发

方案：App 外壳 + WebView（渲染 H5 页面），基于此搭建 App 开发模型。原生侧（Android Studio / Xcode）尽量不碰，找合适的人来做。

---

# Node.js

## NodeJS 学习索引

知识清单：commonjs/esmodule 模块规范与 require 加载、inspector 调试、coredump 与 heapdump 分析、event loop、events、process/child_process/cluster/worker_threads、os/fs/path/net/http/dns 核心模块、express/koa/egg/nextjs 框架、babel/webpack/eslint 工具、自研 CLI、深入 C/C++。

源码安装步骤：下载源码 → 编译 → 安装（sudo）→ 改 npm registry 为国内源 → 改 npm prefix（~/.npm-global）→ 配 PATH（重装时删 ~/.npm-global 并复查配置）；日常建议直接用 nvm 管理多版本。

## Nodejs 应用生产环境远程调试

- 本地：`node --inspect-brk app.js`，用 Chrome DevTools 调试（比 VS Code Attach 好在可直接加载远程源码，无需本地有对应代码）。
- 测试环境：指定 IP+端口 `node --inspect-brk=0.0.0.0:9229 app.js`，DevTools → Add connection 填测试机 IP 与端口。
- 生产环境：难点是网络隔离 + 防火墙。方案一：通过跳板机（其上装有 Chrome）连生产调试端口；方案二：命令行调试 `node inspect app.js`，常用命令 `cont/c`（继续）、`next/n`（下一步）、`step/s`（步入）、`out/o`（步出）、`sb()`（设断点）。注意：多文件调试要提前设断点；用 babel register + polyfill 跑 ES6 module 时行号与源码不一致，设断点前先进 repl 看运行时源码行号。

---

# Event Loop

## 浏览器中的 Event Loop

HTML 标准：event loop 用于协调事件、用户交互、脚本、渲染、网络请求等，分 browsing contexts 和 workers 两类。

- **Task**：一个 event loop 有一个或多个 task 队列，按任务源分队列：DOM 操作、用户交互、网络请求、script、setTimeout/setInterval、I/O、UI 交互、setImmediate（Node）。**标准中没有 macrotask（宏任务）的说法**。
- **Microtask**：一个 event loop 只有一个 microtask 队列：promise 及其 then/catch 回调、MutationObserver、process.nextTick（Node）。
- 机制一句话：**先运行一个 task，然后清空 Microtask 队列，再运行下一个 task，再清空 Microtask 队列**。

示例 `setTimeout(x1); setTimeout(x2); Promise.resolve().then(p3); console.log('start')`（定时器内各含 promise）输出顺序：`start → promise3 → timer1 → promise1 → timer2 → promise2 → timer3`。

## Node.js 中的 Event Loop

事件循环六个阶段（libuv 模型）：

```
timers → pending callbacks → idle/prepare → poll → check → close callbacks
```

poll 阶段负责获取新的 I/O 事件（incoming connections/data），各阶段间穿插执行 nextTick 与 microtask。

## Event Loop 要点速记

- 标准定义在 HTML 规范中；实现方是 Node.js 和 Chrome，**不是 JS 引擎**。
- 只有 Task 与 MicroTask 两种，无宏任务之说；Task 由浏览器/Node 实现，MicroTask 交给 JS 引擎（V8）。
- Timer 精度：从源码看 window 上精度较低，约 15.5ms。

---

# 数据库与中间件

## MongoDB / MySQL / Redis 速查

MongoDB（Mac）：

```shell
brew tap mongodb/brew && brew install mongodb-community@4.4
brew services start mongodb-community@4.4   # 启动（stop 停止）
mongod --config /usr/local/etc/mongod.conf --fork  # 后台进程
# 客户端：mongo → show dbs → use xxx → show collections → db.xxx.find().pretty()
```

MySQL：Mac 下默认无 root 密码（需重置）；命令行登录 `/usr/local/MySQL/bin/mysql -u root -p`。

Redis：

```shell
./redis-server redis.conf          # 启动
./redis-cli                        # 客户端
redis-cli -h 127.0.0.1 -p 6379 shutdown  # 停止
# 常用：flushdb / flushall / get key / keys * / dbsize
```

## MQ 消息队列对比

| MQ | 特点 | 适用 |
| --- | --- | --- |
| RabbitMQ | Erlang，万级吞吐，稳定、功能完备、支持事务；消息大量堆积时性能下降 | 稳定性优先的企业级应用 |
| RocketMQ | Java，十万级吞吐，分布式高可用、消息可靠；只支持 Java/C++ | 阿里系、国内互联网公司 |
| Kafka | Scala，百万级吞吐，面向日志、可动态扩展；不支持消息优先级与标准协议，在线业务时延偏高 | 日志与大数据场景 |
| ActiveMQ | Java，简单稳定，性能一般，5.x 后维护减少 | 小型系统（不推荐新用） |

ActiveMQ 本机控制台 `localhost:8161`（admin/admin）；Node 可用 `stomp-client` 连 61613 端口订阅/发布 topic。

---

# 工程化与工具

## Docker 技术实践（Superset 部署）

常用命令：

```shell
docker image build -t base_superset .          # 构建
docker tag <id> hub.example.com/ns/img:0.0.3   # 打标签
docker push hub.example.com/ns/img:0.0.2       # 推送
docker run --rm -p 8001:3011 -it --entrypoint bash <image>  # 启动并进入
docker container exec -it <containerID> /bin/bash           # 进入运行中容器
docker rm -v $(docker ps -aq -f status=exited) # 批量删已退出容器
docker volume rm $(docker volume ls -q)        # 批量删 volume
```

生产部署 Superset 的坑与解法：官方/热门镜像多基于 ubuntu，公司要求继承 centos 基础镜像 → 自制父镜像（`FROM python36_centos7_base` + yum 装依赖）；打包环境不能访问外网 → 缺的包用 `COPY xxx.rpm` + `rpm -ivh` 离线安装（推荐，比镜像源可靠）；`requirements.txt` 用 pip3.6 安装并清缓存。交付镜像再做一层：创建 work 用户、COPY 代码、配 PATH/PYTHONPATH、注入 entrypoint。另有细节：superset 脚本里的 python 改 python3；package.json 去掉安装极慢的 cypress；`.dockerignore` 排除 `__pycache__`/node_modules/coverage/tests 等。

## nginx 自签名证书配置 HTTPS

```shell
yum install openssl openssl-devel
openssl genrsa -des3 -out server.key 2048          # 生成私钥（有口令）
openssl req -new -key server.key -out server.csr   # 生成 CSR
cp server.key server.key.org
openssl rsa -in server.key.org -out server.key     # 去除口令（免重启输入）
openssl x509 -req -days 3650 -in server.csr -signkey server.key -out server.crt  # 自签证书
```

nginx 配置：`listen 443; ssl on; ssl_certificate server.crt; ssl_certificate_key server.key;`，重启生效。Mac 上双击 `.crt` 导入 keychain 并设"总是信任"。

## GitHub 回退代码到历史版本

```shell
git log --pretty=oneline            # 1. 查历史版本 id
git reset --hard <commit-id>        # 2. 本地回退
git push -f -u origin main          # 3. 强推远程（注意分支名 main/master）
git pull                            # 4. 重新拉取验证
```

**注意：回滚前务必备份代码！**

## 常用命令备注速查

Node/npm：

```shell
npm config set registry https://registry.npm.taobao.org  # 淘宝镜像
npm root -g                       # 全局包路径
npm ls -g --depth 0               # 查看全局包（--depth 0 只看一级）
# nvm 与全局 prefix 冲突时：nvm use --delete-prefix v14.16.0
```

nginx（Mac brew）：`sudo nginx -c /opt/homebrew/etc/nginx/nginx.conf` 启动；`sudo nginx -s reload` 重启；`kill -QUIT <pid>` 优雅停止。

brew 服务管理：`brew services start mongodb/brew/mongodb-community` / `redis` / `activemq`。

Git：`git remote prune origin` 删除已无对应远程的本地分支。

端口与进程：`ps -ef | grep 进程名` 查 pid → `netstat -nap tcp | grep <pid>`；反向 `netstat -nap tcp | grep 端口号`。

强制刷新 DNS（macOS 10.10.4+）：`sudo killall -HUP mDNSResponder`（10.10~10.10.3 用 `discoveryutil mdnsflushcache`，10.6~10.6.8 用 `dscacheutil -flushcache`）。

Ubuntu 初装清单：换国内软件源（18.04 需直接改源文件）→ `apt-get update` → 装 vim/sshserver/git/tmux/curl/vscode/node（用 nvm）/chrome；ssh 免密可用证书登录。

## 工具积累（软件清单）

- Chrome 插件：Octotree、gitlab-tree、React/Redux Developer Tools、EditThisCookie、GoFullPage、JSONView、Web Vitals、VisBug 等。
- Mac：brew、iterm2/zsh、tmux、Typora、VS Code、draw.io、asciiflow、xmind、licecap（Gif）、wireshark、charles、docker、postman、KeyCastr、dash（离线文档）。
- VS Code 插件：EditorConfig、Prettier、eslint、Code Runner、CodeLLDB、Remote SSH、Vim、hexdump 等。
- Node：PM2（含 app.pm2.io 监控）、depcheck。

## VSCode 无代码提示解决办法

依次尝试：① 设置搜 prevent 取消快速建议的勾选；② 右下角文件类型改为自动检测或手动选对；③ settings.json 加 `"emmet.includeLanguages": {"javascript": "javascriptreact"}`；④ **最终奏效**：联机服务设置搜 `@tag:usesOnlineServices`，勾选 `TypeScript: Disable Automatic Type Acquisition`（自动类型获取，提高 IntelliSense 能力）。

## Mac/Linux 自定义终端欢迎界面

打开 `/etc/motd`，把 ASCII 图画复制进去，保存后重启终端即可。

## Chrome 禁止自动更新与多版本安装

禁止自动更新：关闭 Chrome → 删除 `/Library/Google/GoogleSoftwareUpdate/GoogleSoftwareUpdate.bundle`（`~/Library/...` 下可能也有一份）→ 重开后提示"无法自动更新"点不再询问。

多版本共存（用于兼容性/性能测试）：下载离线历史版本 dmg → 拖入 Applications 时选 Keep Both → 重命名为如 `Google Chrome70.app` → 用脚本编辑器新建脚本（存为 Application 格式）：

```shell
do shell script "/Applications/Google\\ Chrome70.app/Contents/MacOS/Google\\ Chrome --user-data-dir=/Users/$USER/Library/Application\\ Support/Google/Chrome70 > /dev/null 2>&1 &"
```

关键是每个版本用独立的 `--user-data-dir`。

## xTrace：屏蔽追踪脚本的 Chrome 插件

自研 Chrome 扩展，屏蔽收集用户行为/强制关注的脚本（如 CSDN "关注博主阅读全文"）。原理：这类博文为 SEO 采用 SSR 渲染，遮蔽内容靠前端 JS 实现，阻断脚本执行即可显示全文。支持自定义拦截规则，内置规则如 `://hm.baidu.com/`、`://www.google-analytics.com/`、`://csdnimg.cn/...detail` 等；也可用于屏蔽广告域名。离线安装：开发者模式 → 加载已解压的扩展程序（crx 可改后缀解压或 7zip 提取）。

## 全栈学习路线图

各方向目标与要点：

- HTML：标准、标签、实践、SEO。
- CSS（目标：手写 BFC/FFC/GFC 布局）：盒模型 + 布局 + 定位 + 动画；预/后处理器 Sass/Less/Stylus/PostCSS。
- JS（目标：手写 call/apply/bind、Promise、Debounce/Throttle）：语法、算法与数据结构、预编译、模块化、benchmark.js 基准测试、ES5/ES6 对比、TypeScript。
- NodeJS（目标：手写 module 模块加载）：module/fs/HTTP/IO/event/Buffer/Stream/Error/OS/Debug/npm。
- 浏览器 API（目标：form/event/ajax/cache/storage）：history 与 popstate 自定义监听；cache（http cache/cacheStorage/applicationCache）；storage（cookie/localStorage/sessionStorage/indexdb/websql）；跨域 cors；CSP；web worker / service worker / PWA；websocket 与 socket.io；web push；performance。
- Web 安全：XSS、CSRF、点击劫持、URL 跳转、SQL 注入、OS 命令注入。
- 工程化：webpack、pm2、ab 压测、babel、eslint/tslint/stylelint、Jest/Mocha+Chai/nyc、Git hooks、git rebase、Lerna、jsconfig/tsconfig/editorconfig/jsdoc/*.d.ts。
- ESLint 大厂规范：Airbnb、Standard、Google。
- CI：Travis、Github Actions。
- ASCII 绘图：Graph::Easy、asciiflow。

---

# 面试手写代码系列（FE）

## FE 手写面试：手写代码题清单

31 题突击清单（♥ 为重要度）：模拟实现 apply/call/bind；ES5 继承；模拟 new / Object.create / instanceof；函数柯里化 currying；防抖 debounce、节流 throttle；深浅拷贝；Promise.all / race / any；数组 flat/map/filter/reduce；String.trim；数字千分位；DOM 事件委托；div 拖拽；Event-BUS 与发布-订阅 EventEmitter；七大排序（插入/希尔/冒泡/快速/选择/堆/归并）；DOM 树操作（Tree→数组的 bfs/dfs、数组→Tree）；Promise 应用（sleep、封装 ajax、异步并发任务队列）。

专题：闭包应用、this 绑定与作用域链、Promise 应用、DOM 树算法、CSS 布局/定位/动画、正则表达式。

## FE 手写算法：数据结构与算法计划

方法：每个专题刷两遍（C 一遍、JS 一遍）；JS 尽量用库函数，C 尽量不用库；每日 2 专题 4~6 题直到熟练。

专题清单（leetcode tag）：栈、队列、链表、字符串、堆/优先队列、二叉树、二分查找、双指针、DFS、BFS、数学、前缀和、位运算、KMP、回溯、动态规划、贪心、快速选择、滑动窗口、字典树；中级：并查集、单调栈、单调队列；高级（暂不深入研究）：树状数组、线段树、扫描线、状态压缩。

数据结构清单：数组、链表（单/双/循环）、栈（单调栈）、队列（优先/双端/循环）、串（KMP）、二叉树/m 叉树（AVL、红黑树）、图（邻接矩阵、并查集、最小生成树、最短路径、拓扑排序 AOV、关键路径 AOE）、哈希表（Set/Map）。

并查集：解决图论「动态连通性」问题。C 语言哈希用 uthash.h。参考：programmercarl.com、oi-wiki.org、datastructures-js。

## FE 手写模式：23 种设计模式

SOLID 五原则：

- S 单一职责 SRP：一个类只有一个引起变化的原因；
- O 开放封闭 OCP：对扩展开放、对修改关闭；
- L 里氏代换 LSP：子类可扩展父类功能但不改变其原有功能；
- I 接口隔离 ISP：依赖建立在最小接口上；
- D 依赖倒置 DIP：依赖抽象而非细节。

23 种：创建型（单例、原型、工厂方法、抽象工厂、建造者）；结构型（装饰器、适配器、代理、桥接、外观、组合、享元）；行为型（策略、观察者、发布-订阅、迭代器、状态、解释器、中介者、备忘录、访问者、模板、职责链、命令）。其中装饰器、迭代器、原型在 JS/TS 语言层面已内置支持。

## FE 手写 JSTS / CSS / Clang：学习计划

- JS/TS：ES5 核心（this/new/create/原型链/instanceof/typeof、变量提升/执行上下文/作用域链/闭包/继承、call/apply/bind/deepcopy/curry/debounce/throttle）；ES6（Promise、正则、es6.ruanyifeng.com）；TS 类型定义/编译配置/面向对象/声明文件；Clean Code Javascript。关键内置对象：Object、Function、String、Array、Map/Set、Proxy/Reflect、Generator。Node 进阶：process、worker-threads、IPC、fs/net、events、hooks。
- CSS：选择器、定位、单位（PC/H5）、布局（三大流/盒模型/BFC/Flex/Grid）、动画；高级：样式优先级与继承、默认样式清除、重绘回流、媒体查询、sass/less/stylus/postcss 增强（嵌套/变量/mixin/函数运算/模块化）。
- C/C++：C 语言、C++、STL；操作系统：系统基础、系统编程、网络编程（多路 I/O、epoll）。

## FE 面试八股文（微前端 / 低代码 / 组件配置化）

八股文体系：HTML、CSS、JS（上下）、React（上下）、浏览器原理、前端性能、网络通信。

前端三大递进提效方案：功能开发（HTML/CSS/JS）→ 工程化（脚手架/规范/测试/CI，TS/Node/React/Webpack/Babel/ESLint）→ 平台化（低代码、规范/协议/架构/生态）。

- **微前端 qiankun（小而美）**：拆解巨石应用，解决代码耦合与发布冲突；沙箱 = CSS 沙箱 + JS 沙箱。
- **低代码 low-code（大而全）**：解决 offline 重复 CRUD；数据模型驱动，核心价值降本增效 + 角色赋能；设计原则"协议先行 + 最小内核 + 最强生态"，自下而上：协议 → 引擎 → 生态 → 平台；引擎生态 = 物料 + 设计器 + 插件（痛点是难应对框架升级，需模块化、支持独立升级）。
- **组件配置化平台（小而美）**：同一组件被不同页面接入，按业务场景展示不同交互，同时收集数据与支持 AB 测试。

## FE 前端工程与工程化工具

- 前端工程：Node 核心（需 OS/网络基础）；React 进阶（基础 → React17 手写 → 源码 → react-redux/redux-saga）；Webpack（使用 + 源码 + 面试题）；WebSocket、GraphQL（难点：限流、版本控制、缓存、并发）、WebRTC/WebGL（threejs/canvas/svg）知识储备；单元测试（Node/React 项目）。
- 工具：Charles、Wireshark（抓包）、Docker、VS Code + editorconfig + eslint + prettier（三者配合需磨合）、VS Code Debug（node/browser/addon）、Shell、Python。

## 前端基础面试题

考察框架（会不会写代码、写得好不好；核心 = 算法 + 数据结构 + 设计模式）：

- JS：OS/网络/编译器基础、原型链与继承、Object 与 Function、this 绑定（必考）、闭包（必考）、手写 debounce/throttle/call/apply/bind、手写数组 push/pop/shift/unshift/reduce、设计模式、Promise（必考，含手写库函数）。
- HTML/CSS：BFC/IFC/GFC/FFC、less/sass/postcss、水平垂直居中、文本溢出省略、隐藏方案（opacity:0 / display:none / visibility:hidden 区别）。
- 浏览器：HTTP（缓存、状态码、Method）、渲染过程、跨域方案、DOM 事件（冒泡与捕获）、Web 存储（cookie/cache/storage/indexdb，必考）、Web 安全（XSS/CSRF/SQL 注入）、DNS。
- Node：异步 I/O、多线程/多进程数据交换、模块循环依赖、异步流程处理（必考）、CPU/内存 dump 收集与分析（高级）。

浏览器渲染过程：解析 HTML 生成 DOM 树、解析 CSS 生成 CSSOM 树 → 合并为渲染树 → Layout（回流，算几何信息）→ Painting（重绘，得绝对像素）→ Display（像素交 GPU 显示）。性能核心：减少重绘与回流（可用 Chrome DevTools Layers/Rendering 面板分析；transform 优于 left/top，走 GPU 合成层）。

## 前端英语 / 后端 / 算法面试题（合并）

- 英语面试题库：自我介绍、浏览器渲染流程、DOM 事件委托、AJAX 后台处理、闭包原理、BFC、visibility/display/opacity 区别、reflow vs repaint、GET vs POST、页面缓存控制、跨域。
- 后端（OS 方向）：进程与 PCB 组成；线程及线程间共享/独享数据；进程通信本质（fd：open/close/read/write）；多进程通信方式（pipe/fifo/mmap/signal/socket）。
- 算法面试：前端接触最多的两种数据结构是 DOM 树（m 叉树）和 JSON（Map 键值对），算法题围绕二者展开；详细刷题计划见「FE 手写算法」。

---

# Mac / 服务器 / 运维

## 搭建家庭服务器（含 Docker 部署脚本）

硬件：路由器 + Mac mini（4C8G/1TB/OS 10.12.6）+ 硬盘外设。软件（均设开机自启）：nginx、nvm、node 12、pm2、mongodb 4.2、redis、activemq、docker、mysql。

远程访问：VNC 端口 5387（`vnc://ip:5387/`）、SSH 端口 5390（`ssh -p 5390 user@ip`）；文件传输 `scp -P 5390` 或 `rsync -avz --progress -e 'ssh -p 5390'`。

**私有 DNS（sameersbn/bind）**：

```shell
docker run --name='bind' -d -p 53:53/tcp -p 53:53/udp -p 10000:10000/tcp \
  -e WEBMIN_ENABLED=true -v ~/bind:/data --restart unless-stopped sameersbn/bind:latest
```

Webmin 管理页 `https://localhost:10000/`（root/password），加记录 `cloudreve.dev -> 192.168.0.107`；路由器 DHCP 首选 DNS 改为私有 DNS 地址，刷新缓存 `sudo killall -HUP mDNSResponder`。坑：Mac Chrome 访问自签名 https 页面空白处盲打 `thisisunsafe`；nslookup 通但 ping 不通要强制刷新 DNS 缓存；iOS13/macOS10.15 不再支持 SHA-1 证书（终极方案：申请真实域名证书绑定本地 IP）。

**私有云盘 Cloudreve（docker-compose，附 Aria2 离线下载）**：三个服务同处 `cloudreve-network`：nginx:alpine（80/443 反代 `cloudreve:5212`，443 走自签证书）、p3terx/aria2-pro（6800/6888，RPC_SECRET）、xavierniu/cloudreve（挂载 uploads、conf.ini、cloudreve.db、avatar 及 ~/Documents）。.env 配置 PUID/PGID=0、ARIA2_RPC_SECRET 及各路径。手动分步部署等价流程：建 network → 写 nginx conf（80 + 443 ssl 反代）→ 起 nginx → 起 aria2 → 预建 conf.ini 与 cloudreve.db → 起 cloudreve → 首次启动日志中可见初始管理员账号密码。

nginx 收尾：启用 80 端口、映射静态资源目录（注意 403 权限问题）、部署自研 web 应用。

## OSX 修改 SSH / VNC 端口

简单方案：修改 `/System/Library/LaunchDaemons/ssh.plist`（或 `com.apple.screensharing.plist`）中 Sockets 段的 `SockServiceName` 为目标端口，然后重载：

```shell
sudo launchctl unload /System/Library/LaunchDaemons/ssh.plist
sudo launchctl load /System/Library/LaunchDaemons/ssh.plist
```

（早期系统需先关闭 SIP 文件保护。）

免关 SIP 的正规方案（launcher 守护进程法）：因为改名的 daemon 不能正常工作，需同名"遮蔽"——但重启后系统仍加载 /System 原版，所以要禁用原版 + 加一个 launcher 强制加载 /Library 下的修改版：

1. 系统偏好中先开启屏幕共享（否则进 observe-only 模式）；
2. `sudo launchctl unload -w /System/Library/LaunchDaemons/com.apple.screensharing.plist`（ssh 同理）；
3. 拷贝 plist 到 `/Library/LaunchDaemons/` 同名文件，编辑 Sockets 段（如监听 localhost:5390）；
4. 新建 `com.apple.screensharing.launcher.plist`：`RunAtLoad=true`、`LaunchOnlyOnce=true`，ProgramArguments 为 `/bin/launchctl load -F /Library/LaunchDaemons/com.apple.screensharing.plist`；
5. `sudo launchctl load -w` 加载 launcher。

## OSX 进程杀不死的解决（launchd）

现象：kill 掉进程后立即重启（如 GlobalProtect 状态栏图标）。排查：PPID=1 说明是 launchd（等同 Linux 的 systemd，launchctl 等同 systemctl）拉起的。

结论：三个目录下的 `*.plist` 会按规则自动重启程序——`/Library/LaunchDaemons`（boot 后启动）、`/Library/LaunchAgents`（登录系统启动）、`~/Library/LaunchAgents`（特定用户登录启动）；若 plist 设了 `KeepAlive` 就会杀死后立刻重启（`StartCalendarInterval` 可定时启动，如 Java Updater 每周五 18:10）。

处理：`launchctl stop` 停止、`unload` 卸载、`load` 加载对应 plist 后，再卸载软件本体。

## Ubuntu 搭建 shadowsocks 服务

手动步骤：`apt-get install python-pip python-setuptools m2crypto` → `pip install shadowsocks` → 写 `/etc/shadowsocks.json`（server 填内网 IP、port_password 支持多端口多密码、method 如 aes-256-cfb）→ `ssserver -c /etc/shadowsocks.json -d start|stop`。可写一键脚本：随机端口（10010-10050）+ 随机密码，自动取本机 IP 生成配置，并生成 `~/start_ss.sh`、`stop_ss.sh`、`restart_ss.sh`。

常见报错：openssl 升级到 1.1.0 后报 `undefined symbol: EVP_CIPHER_CTX_cleanup`（该函数被废弃，改名为 `EVP_CIPHER_CTX_reset`）。修改 `.../shadowsocks/crypto/openssl.py` 中两处 `EVP_CIPHER_CTX_cleanup` 为 `EVP_CIPHER_CTX_reset` 即可。

防墙关键——**必须配流量混淆 obfs**（普通 ss/SSR 流量已可被识别）：用 shadowsocks-libev + simple-obfs 一键脚本，服务端配置 `"plugin":"obfs-server", "plugin_opts":"obfs=http"`；前面再套 nginx，利用 WebSocket 升级头分流伪装成正常 HTTP：

```nginx
location / {
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    if ($http_upgrade = "websocket") {
        proxy_pass http://127.0.0.1:8388; # ss-server 端口
    }
}
```

客户端配 obfs-local 插件，`plugin_opts: "obfs=http;obfs-host=域名"`，server_port 走 80（nginx 反代到真实端口）。IP 被墙后的 CloudFlare 方案：域名 CNAME 接入 CF，回源 A 记录填真实服务器 IP；注意 CF 免费版仅支持 80/8080/8880/2052/2082/2086/2095 等 HTTP 端口，ss 端口须设为其中之一；链路绕圈（client → CF → server），速度一般。另可用 ufw 做端口访问控制降低被探测概率。（2019.03 注：这些方法也已逐渐失效，需自行寻找新姿势。）

## 阿里云服务器

两台 ECS 的 SSH 入口备忘：杭州 `ssh root@47.98.209.40`、香港 `ssh root@47.242.104.13`。

---

# 其他

## 研究生考试（非全）备考

科目：政治 100（肖 4 肖 8）、数学二 150（高数 + 线代）、英语二 100（阅读为大头）、计算机 408 150（计组/数据结构/操作系统/计网）。节奏：基础 03~06 月 → 强化 07~09 → 冲刺 10~12 → 模拟考前。

做题顺序：政治按序；英语作文 → 阅读 → 新题型 → 翻译 → 完形；数学填空 → 大题 → 选择；408 大题 → 选择。复习秘诀：诵 & 默，repeat & repeat。

弱项：408 的算法代码与描述、复杂度计算、IEEE802.11、IEEE754 浮点数；高数的极限与导数定义、数列极限、积分不等式、矩阵证明。

复试：8 分钟自我简介 PPT + 专业课问答（读研目的：喜欢用计算机技术解决问题，希望接受系统训练）+ 3 分钟英文自我介绍 + 英文 Q&A。目标院校：华东师范大学计算机科学与技术学院电子信息专业（2022.9~2025.6）。备注：非全硕士可申请读博（需考试，不可推免）；公务员报考限 35 周岁以下。

## 2020 年终总结

从业第十年：2010 年毕业来上海，从技术栈后台转前端（HTML/CSS/JS），开发平台从 Windows 全面转 Linux，后投身 Node.js 全栈、折腾 Docker 与集群；近年带团队，招聘管理增多，在工程化与团队规范上收获较大。2020 年完成买房、结婚、生娃、落户四件大事；技术上推进团队 CI/CD 流程，开始重温 Linux 与 C++（学 Node/浏览器源码的根基）；开始向外输出技术文章。2021 展望：知识做减法、发掘本质、多看书；人生无常，但念精进。

## 个人简历（中/英）

汪桂洋（Wang Guiyang），上海，求职方向前端研发经理。技术栈：C/C++、JS/TS、HTML/CSS、Node 工程化工具链（webpack/babel/eslint/jest 等）、React 全家桶、Express/Koa/Eggjs，擅长 Chrome DevTools 调试与 heap-dump/core-dump 分析、Web 性能优化、Docker 与 CI/CD。经历：天泽信息（2010~2012）→ 南京通用（2012~2013）→ 江苏广电网络（2013~2014）→ 携程前端研发经理（2014~2022.6）→ 字节跳动前端研发经理（2022.7~）。代表项目（携程）：SEO 排名优化（排名 22→15、性能分 30→75+）、offline 系统微前端改造（Qiankun）、SEO/PPC 海外部署（加载提速 50%+）、去 .Net 迁移 Node.js、Cargo 统一配置平台（接入 100+ 应用）、Shark 多语言翻译平台（接入 3000+ 应用）、Trip.com H5 React 重构。开源：Chrome 插件 xTrace、Shark，低代码平台 Foxpage。教育：华东师大 CS 硕士（2022~2025）、南通大学自动化本科（2006~2010）。（英文版 Resume 为对应翻译。）

## 个人项目与尚硅谷课程索引

个人项目：已完成 Chrome 插件 xTrace（屏蔽 JS 加载）；待开发——自建评论模块、图片转 ASCII 工具、项目脚手架 create-a-app（基于 CRA）；选题文章——如何精通一门编程语言、用 JS 写解释器/编译器、标准 GitHub 项目的构成。

尚硅谷课程索引（B 站）：入门 HTML5&CSS3（BV1XJ411X7Ud）；核心——李立超 HTML/CSS、JS 基础（BV1YW411T7GX）、JS 高级（BV14s411E7qf）、jQuery、Bootstrap、AJAX；必备——ES6-ES11（BV1uK411H7on）、Node.js（BV1bs411E7pD）、MongoDB、Webpack5（BV1e7411j7T5）、Git（BV15J411973T）；框架——TypeScript（BV1Xy4y1v7S2）、React 全家桶（BV1wy4y1D7JT）、Vue/Vue3、Promise（BV1GA411x7z1）、axios；实战——硅谷外卖（Vue）、谷粒后台/硅谷直聘（React）、谷粒音乐、小程序。

## C 语言学习索引

菜鸟教程 C 标准库速查；C 语言 10 个经典项目（知乎）；重点练习：函数指针、qsort 使用、多线程编程；配套 C++ 与操作系统课程（网易云课堂）。
