Array构造方法的性能差异



```js
var args = Array.prototype.slice.call(arguments);
var args = [].slice.call(arguments);

// ES2015
const args = Array.from(arguments);
const args = [...arguments];

// 以下性能最佳
var args = (arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments));

// 参考
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/arguments
```



#### ESM 编译时加载的实现

#### CJS运行时加载的实现

