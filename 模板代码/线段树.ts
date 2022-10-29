// 线段树（高级）
// 单点修改、区间修改、区间查询
// 通常用于，区间求和、区间求最值
class SegNode {
    lo: number;
    hi: number;
    lazyTag: number; // 懒标记
    add: number; // 区间计数
    max: number; // 区间最值
    sum: number; // 区间求和
    lchild: SegNode | null;
    rchild: SegNode | null;
    constructor(left: number, right: number) {
        this.lo = left;
        this.hi = right;
        this.add = 0;
        this.lchild = null;
        this.rchild = null;
    }
}

// 建树 O(n)
function build(left: number, right: number): SegNode {
    const node = new SegNode(left, right);
    if (left == right) return node;

    let mid = (left + right) >> 1;
    // console.log(mid)
    node.lchild = build(left, mid);
    node.rchild = build(mid + 1, right);
    return node;
}

// 单点修改 O(logn)
function update(root: SegNode, val: number) {
    root.add++;
    if (root.lo == root.hi) return;

    let mid = (root.lo + root.hi) >> 1;
    if (val <= mid) {
        update(root.lchild!, val);
    } else {
        update(root.rchild!, val);
    }
}

// 区间查询 O(logn)
function query(root: SegNode, left: number, right: number): number {
    if (left > root.hi || right < root.lo) return 0;
    if (left <= root.lo && root.hi <= right) return root.add;
    return query(root.lchild!, left, right) + query(root.rchild!, left, right);
}

// 区间修改
