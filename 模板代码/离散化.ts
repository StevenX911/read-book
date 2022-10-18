function discretization(arr: number[]) {
    // 去重
    const set = new Set(arr);
    const a: number[] = new Array(set.size);
    let index = 0;
    for (let item of set) {
        a[index++] = item;
    }
    a.sort((a, b) => a - b); // 离散后数组下标有用
    return a;
}

console.log(discretization([9, 1e9, 4, 5, 3, 5]));

// 离散化的方法有很多，但是目的是一样的，即把原序列的值域映射到一个连续的整数区间，并保证它们的偏序关系不变。
// 这里我们将原数组去重后排序，原数组每个数映射到去重排序后这个数对应位置的下标，我们称这个下标为这个对应数字的 id。
// 已知 “数字“ 获取 ”id“ 可以在去重排序后的数组里面做 “二分查找”，
// 已知 ”id“ 获取 ”数字“ 可以直接把 id 作为下标访问去重排序数组的对应位置。

// 为什么要离散化？
// 因为栈上内存有限，无法声明空间很大的数组，如a[1e9]
