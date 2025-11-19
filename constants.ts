import { AlgorithmCategory, AlgorithmInfo, AlgorithmType } from './types';

export const ALGORITHM_INFO: Record<AlgorithmType, AlgorithmInfo> = {
  [AlgorithmType.BubbleSort]: {
    name: AlgorithmType.BubbleSort,
    category: AlgorithmCategory.Sorting,
    description: "冒泡排序是一种简单的排序算法。它重复地走访过要排序的数列，一次比较两个元素，如果他们的顺序错误就把他们交换过来。走访数列的工作是重复地进行直到没有再需要交换，也就是说该数列已经排序完成。",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)"
  },
  [AlgorithmType.SelectionSort]: {
    name: AlgorithmType.SelectionSort,
    category: AlgorithmCategory.Sorting,
    description: "选择排序将输入列表分为两部分：已排序的子列表和剩余未排序的子列表。它重复地从未排序的子列表中寻找最小元素，并将其移动到已排序子列表的末尾。",
    timeComplexity: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)"
  },
  [AlgorithmType.InsertionSort]: {
    name: AlgorithmType.InsertionSort,
    category: AlgorithmCategory.Sorting,
    description: "插入排序通过构建有序序列，对于未排序数据，在已排序序列中从后向前扫描，找到相应位置并插入。在处理大型列表时，效率不如快速排序、堆排序或归并排序。",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)"
  },
  [AlgorithmType.QuickSort]: {
    name: AlgorithmType.QuickSort,
    category: AlgorithmCategory.Sorting,
    description: "快速排序是一种高效的分治算法。它选择一个“基准”元素，将数组分为两个子数组：小于基准的和大于基准的，然后递归地排序子数组。",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" },
    spaceComplexity: "O(log n)"
  },
  [AlgorithmType.MergeSort]: {
    name: AlgorithmType.MergeSort,
    category: AlgorithmCategory.Sorting,
    description: "归并排序是一种稳定的分治算法。它将数组分成两半，分别排序，然后将排序后的两半合并在一起。它保证了 O(n log n) 的性能。",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    spaceComplexity: "O(n)"
  },
  [AlgorithmType.BinarySearch]: {
    name: AlgorithmType.BinarySearch,
    category: AlgorithmCategory.Searching,
    description: "二分查找在有序数组中查找目标值。它将目标与中间元素比较，排除一半的搜索区域。要求数组必须是有序的。",
    timeComplexity: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
    spaceComplexity: "O(1)"
  },
  [AlgorithmType.LinearSearch]: {
    name: AlgorithmType.LinearSearch,
    category: AlgorithmCategory.Searching,
    description: "线性查找从头到尾顺序检查列表中的每个元素，直到找到目标值或检查完所有元素。它适用于未排序的列表。",
    timeComplexity: { best: "O(1)", average: "O(n)", worst: "O(n)" },
    spaceComplexity: "O(1)"
  },
  [AlgorithmType.BFS]: {
    name: AlgorithmType.BFS,
    category: AlgorithmCategory.Graph,
    description: "广度优先搜索 (BFS) 从根节点开始，先探索邻居节点，再探索下一层级的节点。常用于寻找无权图的最短路径。",
    timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
    spaceComplexity: "O(V)"
  },
  [AlgorithmType.DFS]: {
    name: AlgorithmType.DFS,
    category: AlgorithmCategory.Graph,
    description: "深度优先搜索 (DFS) 沿着分支尽可能深地探索，直到无法继续为止，然后回溯。常用于拓扑排序和迷宫生成。",
    timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
    spaceComplexity: "O(V)"
  },
  [AlgorithmType.Dijkstra]: {
    name: AlgorithmType.Dijkstra,
    category: AlgorithmCategory.Graph,
    description: "Dijkstra 算法用于在加权图中寻找从起始节点到所有其他节点的最短路径。它贪心地选择当前距离最小的节点进行扩展。",
    timeComplexity: { best: "O(E log V)", average: "O(E log V)", worst: "O(E log V)" },
    spaceComplexity: "O(V)"
  },
  [AlgorithmType.TopologicalSort]: {
    name: AlgorithmType.TopologicalSort,
    category: AlgorithmCategory.Graph,
    description: "拓扑排序是有向无环图 (DAG) 顶点的线性排序，使得对于每条有向边 u->v，顶点 u 都在 v 之前。常用于任务调度和依赖解析。",
    timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
    spaceComplexity: "O(V)"
  },
  [AlgorithmType.Prim]: {
    name: AlgorithmType.Prim,
    category: AlgorithmCategory.Graph,
    description: "Prim 算法是求解加权无向图最小生成树 (MST) 的贪心算法。它从一个顶点开始，逐步增加权重最小的边来扩展树。",
    timeComplexity: { best: "O(E log V)", average: "O(E log V)", worst: "O(E log V)" },
    spaceComplexity: "O(V)"
  },
};

export const ALGORITHM_CATEGORIES = {
  [AlgorithmCategory.Sorting]: [
    AlgorithmType.BubbleSort, 
    AlgorithmType.QuickSort,
    AlgorithmType.MergeSort, 
    AlgorithmType.InsertionSort, 
    AlgorithmType.SelectionSort
  ],
  [AlgorithmCategory.Searching]: [
    AlgorithmType.BinarySearch,
    AlgorithmType.LinearSearch
  ],
  [AlgorithmCategory.Graph]: [
    AlgorithmType.BFS, 
    AlgorithmType.DFS, 
    AlgorithmType.Dijkstra,
    AlgorithmType.TopologicalSort,
    AlgorithmType.Prim
  ],
};