class BinaryIndexTree {
    c: number[];
    constructor(n: number) {
        this.c = new Array(n).fill(0);
    }
    init() {
        // 这块通常会根据题意对树状数组进行初始化
    }
    lowbit(x: number) {
        return x & -x;
    }
    // O(logn)
    // 查询[0, x-1]的和
    query(x: number) {
        let ans = 0;
        for (let i = x; i > 0; i -= this.lowbit(i)) {
            ans += this.c[i];
        }
        return ans;
    }
    // x位置的数发生变化，变化量为t
    // O(logn)
    // c = 树状数组， x = 原数组下标+1， t = 改变值
    // 这里的x为 原数组下标 + 1， 原因是 树状数组下标是从1开始的
    update(x: number, t: number) {
        for (let i = x; i < this.c.length; i += this.lowbit(i)) {
            this.c[i] += t;
        }
    }
}

// 树状数组 用于统计前缀和 与 区间和，插入和查询的效率都是O(logn)
