// 归并排序 体现分治思想
// TODO
function sortArray(nums: number[]): number[] {
    const temp = new Array(nums.length).fill(0);

    // 治
    const merge = (nums: number[], lo: number, mid: number, hi: number) => {
        for (let i = lo; i <= hi; i++) temp[i] = nums[i];
        let cnt = lo;
        let i = cnt,
            j = mid + 1;
        while (i <= mid || j <= hi) {
            if (i > mid) nums[cnt++] = temp[j++]; // 这里处理比较精妙
            else if (j > hi) nums[cnt++] = temp[i++]; // 这里处理比较精妙
            else if (temp[i] <= temp[j]) nums[cnt++] = temp[i++];
            else nums[cnt++] = temp[j++];
        }
    };
    // 分
    const sort = (nums: number[], lo: number, hi: number) => {
        if (lo == hi) return;
        let mid = lo + ((hi - lo) >> 1);
        sort(nums, lo, mid);
        sort(nums, mid + 1, hi);
        merge(nums, lo, mid, hi);
    };

    sort(nums, 0, nums.length - 1);
    return nums;
}
