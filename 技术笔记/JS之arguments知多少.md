Array构造方法的性能差异



```js
// arguments转[] --- ES5写法
var args = Array.prototype.slice.call(arguments);
var args = [].slice.call(arguments);

// arguments转[] --- ES6写法
const args = Array.from(arguments);
const args = [...arguments];

// 以下性能最佳
var args = (arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments));

// 参考
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/arguments
```

