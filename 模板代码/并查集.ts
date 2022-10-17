class UnionFind {
    total: number; // 数据规模，根据题意设定
    parent: number[]; // 保存并查集
    size: number[]; // 并查集分量的大小（秩）
    count: number; // 非连通分量的个数
    constructor(total) {
        this.total = total;
        this.parent = [];
        this.size = [];
        this.init();
    }

    init() {
        this.count = this.total;
        for (let i = 0; i < this.total; i++) {
            this.parent[i] = i; // 初始时根节点都是自己
            this.size[i] = 1; // 初始时大小为1
        }
    }

    // 将p和q节点连通
    unions(p: number, q: number) {
        let rootP = this.find(p);
        let rootQ = this.find(q);

        if (rootP == rootQ) return;

        if (this.size[rootP] > this.size[rootQ]) {
            this.parent[rootQ] = rootP;
            this.size[rootP] += this.size[rootQ];
        } else {
            this.parent[rootP] = rootQ;
            this.size[rootQ] += this.size[rootP];
        }
        this.count--;
    }

    // 返回x的根节点
    find(x: number) {
        // 注：根节点的parent是自己
        while (this.parent[x] != x) {
            // 路径压缩
            this.parent[x] = this.parent[this.parent[x]];
            x = this.parent[x];
        }

        return x;
    }

    // 判断p和q是否连通
    connected(p: number, q: number) {
        return this.find(p) !== this.find(q);
    }
}
