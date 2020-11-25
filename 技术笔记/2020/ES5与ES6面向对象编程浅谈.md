#### ES5与ES6面向对象编程浅谈

##### 继承

```javascript
// ES5 继承
function _inherit(SubType, SuperType){
    // 这里还缺少一些空值检查
    SubType.prototype = Object.create(SuperType && SuperType.prototype, {
        constructor: {
            value: SubType,
            enumerable: false,
            writable: true,
            configurable: true
        }
    });
}

function SuperType(name) {
    this.name = name;
    this.colors = ['red', 'blue', 'green'];
}

SuperType.prototype.sayName = function(){
    console.log(this.name);
}
function SubType(name, age){
    SuperType.call(this, name);
    this.age = age;
}

_inherit(SubType, SuperType);

SubType.prototype.sayAage = function(){
    console.log(this.age);
}

var sub = new SubType('bb', 23);
console.log(sub);
sub.colors.push('black');
console.log(sub);

// ES6 继承
class SuperType{
    constructor(name){
        this.name = name;
        this.colors = ['red', 'blue', 'green'];
    }
    sayName(){
        console.log(this.name);
    }
}
class SubType extends SuperType{
    constructor(name, age){
        super(name);
        this.age = age;
    }
    sayAage(){
        console.log(this.age);
    }
}


var sub = new SubType('bb', 23);
console.log(sub);
sub.colors.push('black');
console.log(sub);
```

##### 静态方法
```js
// ES5 定义静态变量和方法
// 在ES5中，我们会将静态方法全部定义到构造函数的对象上，比如我们经常用到的Promise.all()/Promise.race()等
SuperType.staticFun = function(){
  console.log('staticFun');
}
SuperType.staticVar = 'staticVar';

// ES6 定义静态变量和方法
// 在ES6中，可以利用static轻松实现在类上定义静态方法
class SuperType{
  // ... 构造函数及示例方法，参见上方
  
  static staticFun(){
    console.log('staticFun');
  }
}
```

