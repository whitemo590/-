export enum AlgorithmCategory {
  Sorting = '排序算法',
  Searching = '搜索算法',
  Graph = '图算法',
}

export enum AlgorithmType {
  // Sorting
  BubbleSort = '冒泡排序',
  QuickSort = '快速排序',
  MergeSort = '归并排序',
  InsertionSort = '插入排序',
  SelectionSort = '选择排序',
  
  // Searching
  BinarySearch = '二分查找',
  LinearSearch = '线性查找',
  
  // Graph
  BFS = '广度优先搜索 (BFS)',
  DFS = '深度优先搜索 (DFS)',
  Dijkstra = 'Dijkstra 最短路径',
  TopologicalSort = '拓扑排序',
  Prim = 'Prim 最小生成树',
}

// Data structures for state
export interface SortingStep {
  array: number[];
  activeIndices: number[]; // Currently comparing/swapping
  sortedIndices: number[]; // Already sorted
  pivotIndex?: number;     // For QuickSort
  description: string;
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  weight: number;
}

export interface GraphStep {
  nodes: GraphNode[];
  edges: GraphEdge[];
  activeNodes: string[];
  visitedNodes: string[];
  pathNodes: string[]; // For shortest path results
  activeEdges: { source: string; target: string }[];
  distances: Record<string, number>;
  description: string;
}

export type VisualizationState = 
  | { type: 'sorting'; data: SortingStep }
  | { type: 'searching'; data: SortingStep }
  | { type: 'graph'; data: GraphStep };

export interface AlgorithmInfo {
  name: AlgorithmType;
  category: AlgorithmCategory;
  description: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
}