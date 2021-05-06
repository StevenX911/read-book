# JS十大取整方法



#### 1. parseInt()

```js
// js内置函数，注意接受参数是string，所以调用该方法时存在类型转换
parseInt("1.5555") // => 1
```

#### 2. Number.toFixed(0)

```js
// 注意toFixed返回的字符串，若想获得整数还需要做类型转换
1.5555.toFixed(0)  // => "1"
```

#### 3. Math.ceil()

```js
// 向上取整
Math.ceil(1.5555) // => 2
```

#### 4. Math.floor()

```js
// 向下取整
Math.floor(1.5555) // => 1
```

#### 5. Math.round()

```js
// 四舍五入取整
Math.round(1.5555) // => 2

Math.round(1.4999) // => 1
```

#### 6. Math.trunc()

```js
// 舍弃小数取整
Math.trunc(1.5555) // => 1
```

#### 7. 双按位非取整

```js
// 利用位运算取整，仅支持32位有符号整型数，小数位会舍弃，下同
~~1.5555 // => 1
```

#### 8. 按位运或取整

```js
1.5555 | 0  // => 1
```

#### 9. 按位异或取整

```js
1.5555^0  // => 1
```

#### 10. 左移0位取整

```js
1.5555<<0 // => 1
```

上述10种取整方法中，最常用的估计是前2种[我裂开～～]，不过从性能角度看，`位运算取整`和`Math函数`性能最佳，内置方法`parseInt`次之，`toFixed`性能最劣。

以下是Benchmark测试结果，证明了这点，`toFixed`性能是最差的：

```shell
darwin x64
整数取整#getNum1#parseInt x 210,252,532 ops/sec ±2.74% (85 runs sampled)
整数取整#getNum2#toFixed x 3,281,188 ops/sec ±1.54% (86 runs sampled)
整数取整#getNum3#Math.ceil x 778,272,700 ops/sec ±3.97% (87 runs sampled)
整数取整#getNum4#Math.floor x 816,990,140 ops/sec ±0.54% (88 runs sampled)
整数取整#getNum5#Math.round x 814,868,414 ops/sec ±0.65% (88 runs sampled)
整数取整#getNum6#Math.trunc x 821,032,596 ops/sec ±0.54% (91 runs sampled)
整数取整#getNum7#~~num x 813,589,741 ops/sec ±0.67% (90 runs sampled)
整数取整#getNum8#num | 0 x 815,070,107 ops/sec ±0.65% (90 runs sampled)
整数取整#getNum9#num ^ 0 x 812,635,464 ops/sec ±0.74% (90 runs sampled)
整数取整#getNum10#num << 0 x 819,230,753 ops/sec ±0.49% (91 runs sampled)
Fastest is 整数取整#getNum6#Math.trunc,整数取整#getNum10#num << 0
```

> Benchmark[源代码](https://github.com/StevenX911/StevenX911/issues/12)

#### 参考

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/parseInt

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Math