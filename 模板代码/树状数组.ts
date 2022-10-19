class BinaryIndexTree {
    c: number[]; // 树状数组
    n: number; // 原始数组长度（注意，原始数组可能需要离散化，以避免很大值越界的情况）
    constructor(n: number) {
        // 这里n一般为原始数组的长度
        // 但是树状数组从1开始记录，例如[0,1]记录原数组前一个元素的和
        this.c = new Array(n + 1).fill(0);
        this.n = n;
    }
    init(a: number[]) {
        // 这块通常会根据题意对树状数组进行初始化
        // 假定原始数组为a[]
        for (let i = 1; i <= this.n; i++) {
            this.c[i] += a[i - 1];
            if (i + this.lowbit[i] <= this.n) {
                this.c[i + this.lowbit(i)] += this.c[i];
            }
        }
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
    // c = 树状数组， x = （原数组下标+1）， t = 改变值
    // 这里的x为 原数组下标 + 1， 原因是 树状数组下标是从1开始的
    update(x: number, t: number) {
        for (let i = x; i <= this.n; i += this.lowbit(i)) {
            this.c[i] += t;
        }
    }
}

// 树状数组 用于统计前缀和 与 区间和，插入和查询的效率都是O(logn)
// 应用：区间查询、单点修改
