class PriorityQueue {
    heap: [number, number][]; // 复合元素

    constructor() {
        this.heap = [];
        this.heap.push([-1, -1]);
    }

    comp(a: [number, number], b: [number, number]) {
        // return a[1] < b[1]; // 小顶堆
        return a[1] > b[1]; // 大顶堆
    }

    push(x: [number, number]) {
        this.heap.push(x);
        // 元素上浮 shiftup
        for (
            let i = this.heap.length - 1;
            i > 1 && this.comp(this.heap[i], this.heap[i >> 1]);
            i >>= 1
        ) {
            [this.heap[i], this.heap[i >> 1]] = [
                this.heap[i >> 1],
                this.heap[i],
            ];
        }
    }

    top() {
        return this.heap[1];
    }

    pop() {
        let temp = this.heap.pop()!; // 堆尾出队
        if (this.heap.length <= 1) {
            return;
        }
        this.heap[1] = temp; // 将堆尾放入堆顶
        // 元素下坠 shiftdown
        let i = 1,
            j = 2;
        while (j < this.heap.length) {
            // 下坠比较2
            if (
                j != this.heap.length - 1 &&
                this.comp(this.heap[j + 1], this.heap[j])
            ) {
                // 选择左右孩子中小(大)的一个 或者 下标较小(大)的那个
                j++;
            }
            // 下坠比较3
            if (this.comp(this.heap[j], temp)) {
                this.heap[i] = this.heap[j];
                i = j;
                j = i << 1; // 向下找孩子
            } else {
                break;
            }
        }
        // 退出循环后，i的位置即为最终尾部元素所在位置
        this.heap[i] = temp;
    }

    size() {
        return this.heap.length - 1;
    }
}
