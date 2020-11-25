####  JS中的错误处理

在浏览器中，未处理的异常会中断程序执行

```js
try{
  throw new Error('我错了')
} catch(err) {
  console.log(err)
}
```

#### 错误类型——常用、可基于此进行封装

Error：所有错误类型的父类

ReferenceError：引用的变量不存在

TypeError：数据类型不正确

RangeError：数据值不在允许的范围内

SyntaxError：语法错误

#### 错误处理

捕获错误：try...catch...

抛出错误：throw new Error(msg)

#### 错误对象

message属性：错误相关信息

stack属性：函数调用栈的信息