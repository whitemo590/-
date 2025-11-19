import { AlgorithmType, GraphNode, GraphEdge, VisualizationState } from '../types';

// --- Utilities ---
const swap = (arr: number[], i: number, j: number) => {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
};

// --- Sorting Generators ---

function* generateBubbleSort(array: number[]): Generator<VisualizationState> {
  const arr = [...array];
  const n = arr.length;
  let sortedIndices: number[] = [];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield {
        type: 'sorting',
        data: { array: [...arr], activeIndices: [j, j + 1], sortedIndices: [...sortedIndices], description: `比较 ${arr[j]} 和 ${arr[j+1]}` }
      };

      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
        yield {
          type: 'sorting',
          data: { array: [...arr], activeIndices: [j, j + 1], sortedIndices: [...sortedIndices], description: `交换 ${arr[j+1]} 和 ${arr[j]}` }
        };
      }
    }
    sortedIndices.push(n - i - 1);
    yield {
        type: 'sorting',
        data: { array: [...arr], activeIndices: [], sortedIndices: [...sortedIndices], description: `${arr[n-i-1]} 已排序` }
    };
  }
  yield {
    type: 'sorting',
    data: { array: [...arr], activeIndices: [], sortedIndices: Array.from({length: n}, (_, i) => i), description: '排序完成' }
  };
}

function* generateSelectionSort(array: number[]): Generator<VisualizationState> {
    const arr = [...array];
    const n = arr.length;
    const sortedIndices: number[] = [];

    for(let i = 0; i < n; i++) {
        let minIdx = i;
        for(let j = i + 1; j < n; j++) {
            yield {
                type: 'sorting',
                data: { array: [...arr], activeIndices: [minIdx, j], sortedIndices: [...sortedIndices], description: `比较当前最小值 ${arr[minIdx]} 和 ${arr[j]}` }
            };
            if(arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        if(minIdx !== i) {
            swap(arr, i, minIdx);
            yield {
                type: 'sorting',
                data: { array: [...arr], activeIndices: [i, minIdx], sortedIndices: [...sortedIndices], description: `将新最小值 ${arr[i]} 交换到位置 ${i}` }
            };
        }
        sortedIndices.push(i);
    }
    yield { type: 'sorting', data: { array: [...arr], activeIndices: [], sortedIndices: Array.from({length: n}, (_, k) => k), description: '完成' } };
}

function* generateInsertionSort(array: number[]): Generator<VisualizationState> {
    const arr = [...array];
    const n = arr.length;
    
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        yield { type: 'sorting', data: { array: [...arr], activeIndices: [i], sortedIndices: Array.from({length: i}, (_, k) => k), description: `选择 ${key} 进行插入` } };

        while (j >= 0 && arr[j] > key) {
            yield { type: 'sorting', data: { array: [...arr], activeIndices: [j, j+1], sortedIndices: [], description: `将 ${key} 与 ${arr[j]} 比较` } };
            arr[j + 1] = arr[j];
            yield { type: 'sorting', data: { array: [...arr], activeIndices: [j, j+1], sortedIndices: [], description: `将 ${arr[j]} 向后移动` } };
            j = j - 1;
        }
        arr[j + 1] = key;
        yield { type: 'sorting', data: { array: [...arr], activeIndices: [j+1], sortedIndices: Array.from({length: i+1}, (_, k) => k), description: `在索引 ${j+1} 处插入 ${key}` } };
    }
     yield { type: 'sorting', data: { array: [...arr], activeIndices: [], sortedIndices: Array.from({length: n}, (_, k) => k), description: '完成' } };
}

function* generateQuickSort(array: number[]): Generator<VisualizationState> {
    const arr = [...array];
    const n = arr.length;
    
    function* partition(low: number, high: number): Generator<VisualizationState, number, any> {
        const pivot = arr[high];
        let i = low - 1;
        
        yield {
            type: 'sorting',
            data: { array: [...arr], activeIndices: [high], sortedIndices: [], pivotIndex: high, description: `选择基准值 ${pivot}` }
        };

        for (let j = low; j < high; j++) {
            yield {
                type: 'sorting',
                data: { array: [...arr], activeIndices: [j, high], sortedIndices: [], pivotIndex: high, description: `比较 ${arr[j]} 和基准值 ${pivot}` }
            };

            if (arr[j] < pivot) {
                i++;
                swap(arr, i, j);
                yield {
                    type: 'sorting',
                    data: { array: [...arr], activeIndices: [i, j], sortedIndices: [], pivotIndex: high, description: `${arr[i]} < ${pivot}, 交换` }
                };
            }
        }
        swap(arr, i + 1, high);
        yield {
            type: 'sorting',
            data: { array: [...arr], activeIndices: [i + 1, high], sortedIndices: [], pivotIndex: i + 1, description: `基准值就位` }
        };
        return i + 1;
    }

    function* quickSort(low: number, high: number): Generator<VisualizationState, void, any> {
        if (low < high) {
            const pi = yield* partition(low, high);
            yield* quickSort(low, pi - 1);
            yield* quickSort(pi + 1, high);
        }
    }
    
    yield* quickSort(0, n - 1);
    yield {
        type: 'sorting',
        data: { array: [...arr], activeIndices: [], sortedIndices: Array.from({length: n}, (_, k) => k), description: '排序完成' }
    };
}

function* generateMergeSort(array: number[]): Generator<VisualizationState> {
    const arr = [...array];
    const n = arr.length;

    function* merge(l: number, m: number, r: number): Generator<VisualizationState> {
        const L = arr.slice(l, m + 1);
        const R = arr.slice(m + 1, r + 1);
        let i = 0, j = 0, k = l;
        
        while (i < L.length && j < R.length) {
            yield {
                 type: 'sorting',
                 data: { array: [...arr], activeIndices: [l + i, m + 1 + j], sortedIndices: [], description: `比较 ${L[i]} 和 ${R[j]}` }
            };
            if (L[i] <= R[j]) {
                arr[k] = L[i];
                i++;
            } else {
                arr[k] = R[j];
                j++;
            }
            yield { type: 'sorting', data: { array: [...arr], activeIndices: [k], sortedIndices: [], description: `合并: 设置位置 ${k} 为 ${arr[k]}` } };
            k++;
        }

        while (i < L.length) {
            arr[k] = L[i];
            yield { type: 'sorting', data: { array: [...arr], activeIndices: [k], sortedIndices: [], description: `合并剩余左侧元素 ${L[i]}` } };
            i++; k++;
        }

        while (j < R.length) {
            arr[k] = R[j];
            yield { type: 'sorting', data: { array: [...arr], activeIndices: [k], sortedIndices: [], description: `合并剩余右侧元素 ${R[j]}` } };
            j++; k++;
        }
    }

    function* mergeSort(l: number, r: number): Generator<VisualizationState> {
        if (l >= r) return;
        const m = l + Math.floor((r - l) / 2);
        yield* mergeSort(l, m);
        yield* mergeSort(m + 1, r);
        yield* merge(l, m, r);
    }

    yield* mergeSort(0, n - 1);
    yield {
        type: 'sorting',
        data: { array: [...arr], activeIndices: [], sortedIndices: Array.from({length: n}, (_, k) => k), description: '排序完成' }
    };
}

// --- Searching Generators ---

function* generateBinarySearch(array: number[]): Generator<VisualizationState> {
  const arr = [...array].sort((a, b) => a - b);
  const target = arr[Math.floor(Math.random() * arr.length)];

  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    yield {
      type: 'searching',
      data: { array: arr, activeIndices: [mid], sortedIndices: [], pivotIndex: mid, description: `目标: ${target}. 检查中间索引 ${mid} (值: ${arr[mid]})` }
    };

    if (arr[mid] === target) {
      yield {
        type: 'searching',
        data: { array: arr, activeIndices: [mid], sortedIndices: [mid], description: `在索引 ${mid} 找到 ${target}!` }
      };
      return;
    } else if (arr[mid] < target) {
       yield {
        type: 'searching',
        data: { array: arr, activeIndices: [], sortedIndices: [], description: `${arr[mid]} < ${target}, 忽略左半部分` }
      };
      left = mid + 1;
    } else {
       yield {
        type: 'searching',
        data: { array: arr, activeIndices: [], sortedIndices: [], description: `${arr[mid]} > ${target}, 忽略右半部分` }
      };
      right = mid - 1;
    }
  }
}

function* generateLinearSearch(array: number[]): Generator<VisualizationState> {
    const arr = [...array];
    const target = arr[Math.floor(Math.random() * arr.length)];
    
    for (let i = 0; i < arr.length; i++) {
        yield {
            type: 'searching',
            data: { array: arr, activeIndices: [i], sortedIndices: [], description: `检查索引 ${i} (值: ${arr[i]}) 是否等于 ${target}` }
        };
        
        if (arr[i] === target) {
             yield {
                type: 'searching',
                data: { array: arr, activeIndices: [i], sortedIndices: [i], description: `在索引 ${i} 找到目标值 ${target}!` }
            };
            return;
        }
    }
}

// --- Graph Generators ---

export const getDefaultGraph = () => {
    const nodes: GraphNode[] = [
        { id: 'A', x: 100, y: 100, label: 'A' },
        { id: 'B', x: 300, y: 50, label: 'B' },
        { id: 'C', x: 500, y: 100, label: 'C' },
        { id: 'D', x: 100, y: 300, label: 'D' },
        { id: 'E', x: 300, y: 350, label: 'E' },
        { id: 'F', x: 500, y: 300, label: 'F' },
        { id: 'G', x: 300, y: 200, label: 'G' }
    ];
    const edges: GraphEdge[] = [
        { source: 'A', target: 'B', weight: 4 },
        { source: 'A', target: 'D', weight: 2 },
        { source: 'B', target: 'C', weight: 3 },
        { source: 'B', target: 'G', weight: 5 },
        { source: 'C', target: 'F', weight: 1 },
        { source: 'D', target: 'E', weight: 3 },
        { source: 'D', target: 'G', weight: 4 },
        { source: 'E', target: 'F', weight: 2 },
        { source: 'G', target: 'E', weight: 1 },
        { source: 'G', target: 'C', weight: 2 },
    ];
    return { nodes, edges };
};

function* generateBFS(graph: { nodes: GraphNode[], edges: GraphEdge[] }): Generator<VisualizationState> {
    const { nodes, edges } = graph;
    const startNodeId = 'A';
    const queue = [startNodeId];
    const visited = new Set<string>();
    visited.add(startNodeId);
    
    yield {
        type: 'graph',
        data: { nodes, edges, activeNodes: [], visitedNodes: [startNodeId], pathNodes: [], activeEdges: [], distances: {}, description: `从节点 ${startNodeId} 开始广度优先搜索` }
    };

    while(queue.length > 0) {
        const currentId = queue.shift()!;
        
        yield {
             type: 'graph',
             data: { nodes, edges, activeNodes: [currentId], visitedNodes: Array.from(visited), pathNodes: [], activeEdges: [], distances: {}, description: `访问节点 ${currentId}` }
        };

        const neighbors = edges.filter(e => e.source === currentId).map(e => e.target)
           .concat(edges.filter(e => e.target === currentId).map(e => e.source));
        
        const uniqueNeighbors = [...new Set(neighbors)].sort();

        for(const neighborId of uniqueNeighbors) {
             if(!visited.has(neighborId)) {
                 visited.add(neighborId);
                 queue.push(neighborId);
                 yield {
                    type: 'graph',
                    data: { 
                        nodes, edges, 
                        activeNodes: [currentId], 
                        visitedNodes: Array.from(visited), 
                        pathNodes: [], 
                        activeEdges: [{source: currentId, target: neighborId}], 
                        distances: {},
                        description: `发现未访问邻居 ${neighborId}, 加入队列` 
                    }
               };
             }
        }
    }
    yield {
        type: 'graph',
        data: { nodes, edges, activeNodes: [], visitedNodes: Array.from(visited), pathNodes: [], activeEdges: [], distances: {}, description: `BFS 遍历完成` }
    };
}

function* generateDFS(graph: { nodes: GraphNode[], edges: GraphEdge[] }): Generator<VisualizationState> {
    const { nodes, edges } = graph;
    const startNodeId = 'A';
    const stack = [startNodeId];
    const visited = new Set<string>();
    
    while (stack.length > 0) {
        const currentId = stack.pop()!;
        
        if (!visited.has(currentId)) {
            visited.add(currentId);
            
            yield {
                type: 'graph',
                data: { nodes, edges, activeNodes: [currentId], visitedNodes: Array.from(visited), pathNodes: [], activeEdges: [], distances: {}, description: `访问节点 ${currentId}` }
            };

            const neighbors = edges.filter(e => e.source === currentId).map(e => e.target)
                .concat(edges.filter(e => e.target === currentId).map(e => e.source));
            const uniqueNeighbors = [...new Set(neighbors)].sort((a,b) => b.localeCompare(a));

            for(const neighborId of uniqueNeighbors) {
                if(!visited.has(neighborId)) {
                    stack.push(neighborId);
                     yield {
                        type: 'graph',
                        data: { 
                            nodes, edges, 
                            activeNodes: [currentId], 
                            visitedNodes: Array.from(visited), 
                            pathNodes: [], 
                            activeEdges: [{source: currentId, target: neighborId}], 
                            distances: {},
                            description: `将邻居 ${neighborId} 压入栈` 
                        }
                    };
                }
            }
        }
    }
    yield {
        type: 'graph',
        data: { nodes, edges, activeNodes: [], visitedNodes: Array.from(visited), pathNodes: [], activeEdges: [], distances: {}, description: `DFS 遍历完成` }
    };
}

function* generateDijkstra(graph: { nodes: GraphNode[], edges: GraphEdge[] }): Generator<VisualizationState> {
    const { nodes, edges } = graph;
    const startNodeId = 'A';
    const distances: Record<string, number> = {};
    const previous: Record<string, string | null> = {};
    const unvisited = new Set<string>();
    
    nodes.forEach(node => {
        distances[node.id] = Infinity;
        previous[node.id] = null;
        unvisited.add(node.id);
    });
    distances[startNodeId] = 0;

    while (unvisited.size > 0) {
        let currentId: string | null = null;
        let minDesc = Infinity;
        
        unvisited.forEach(id => {
            if (distances[id] < minDesc) {
                minDesc = distances[id];
                currentId = id;
            }
        });

        if (currentId === null || distances[currentId] === Infinity) break;

        unvisited.delete(currentId);

        yield {
            type: 'graph',
            data: { 
                nodes, edges, 
                activeNodes: [currentId], 
                visitedNodes: nodes.map(n => n.id).filter(id => !unvisited.has(id)), 
                pathNodes: [], 
                activeEdges: [], 
                distances: {...distances}, 
                description: `处理节点 ${currentId} (距离: ${distances[currentId]})` 
            }
        };

        const neighbors = edges.filter(e => e.source === currentId || e.target === currentId);
        
        for (const edge of neighbors) {
            const neighborId = edge.source === currentId ? edge.target : edge.source;
            if (unvisited.has(neighborId)) {
                const alt = distances[currentId] + edge.weight;
                
                yield {
                     type: 'graph',
                     data: { 
                        nodes, edges, 
                        activeNodes: [currentId, neighborId], 
                        visitedNodes: nodes.map(n => n.id).filter(id => !unvisited.has(id)), 
                        pathNodes: [], 
                        activeEdges: [{source: currentId!, target: neighborId}], 
                        distances: {...distances}, 
                        description: `检查邻居 ${neighborId}. 路径: ${distances[currentId]} + ${edge.weight} = ${alt}` 
                    }
                };

                if (alt < distances[neighborId]) {
                    distances[neighborId] = alt;
                    previous[neighborId] = currentId;
                     yield {
                        type: 'graph',
                        data: { 
                            nodes, edges, 
                            activeNodes: [neighborId], 
                            visitedNodes: nodes.map(n => n.id).filter(id => !unvisited.has(id)), 
                            pathNodes: [], 
                            activeEdges: [{source: currentId!, target: neighborId}], 
                            distances: {...distances}, 
                            description: `更新 ${neighborId} 的距离为 ${alt}` 
                        }
                    };
                }
            }
        }
    }

    const endNodeId = 'F';
    let curr: string | null = endNodeId;
    const path = [];
    while (curr !== null) {
        path.unshift(curr);
        curr = previous[curr];
    }
    
     yield {
        type: 'graph',
        data: { 
            nodes, edges, 
            activeNodes: [], 
            visitedNodes: nodes.map(n => n.id).filter(id => !unvisited.has(id)), 
            pathNodes: path, 
            activeEdges: [], 
            distances: {...distances}, 
            description: `从 A 到 F 的最短路径: ${path.join(' -> ')}` 
        }
    };
}

function* generateTopologicalSort(graph: { nodes: GraphNode[], edges: GraphEdge[] }): Generator<VisualizationState> {
    const { nodes, edges } = graph;
    const inDegree: Record<string, number> = {};
    nodes.forEach(n => inDegree[n.id] = 0);
    edges.forEach(e => inDegree[e.target] = (inDegree[e.target] || 0) + 1);

    const queue: string[] = [];
    nodes.forEach(n => {
        if (inDegree[n.id] === 0) queue.push(n.id);
    });
    queue.sort();

    const sortedOrder: string[] = [];
    const visited = new Set<string>();

    yield {
        type: 'graph',
        data: { nodes, edges, activeNodes: [], visitedNodes: [], pathNodes: [], activeEdges: [], distances: {}, description: '计算所有节点的入度' }
    };

    while (queue.length > 0) {
        const u = queue.shift()!;
        sortedOrder.push(u);
        visited.add(u);

        yield {
             type: 'graph',
             data: { 
                 nodes, edges, 
                 activeNodes: [u], 
                 visitedNodes: [...visited], 
                 pathNodes: [], 
                 activeEdges: [], 
                 distances: {}, 
                 description: `节点 ${u} 入度为 0, 加入拓扑序列` 
             }
        };

        const neighbors = edges.filter(e => e.source === u).map(e => e.target).sort();
        
        for (const v of neighbors) {
            inDegree[v]--;
            yield {
                type: 'graph',
                data: { 
                    nodes, edges, 
                    activeNodes: [u, v], 
                    visitedNodes: [...visited], 
                    pathNodes: [], 
                    activeEdges: [{source: u, target: v}], 
                    distances: {}, 
                    description: `移除边 ${u}->${v}, 节点 ${v} 入度减为 ${inDegree[v]}` 
                }
            };

            if (inDegree[v] === 0) {
                queue.push(v);
                yield {
                    type: 'graph',
                    data: { 
                        nodes, edges, 
                        activeNodes: [v], 
                        visitedNodes: [...visited], 
                        pathNodes: [], 
                        activeEdges: [], 
                        distances: {}, 
                        description: `节点 ${v} 入度变为 0, 加入队列` 
                    }
                };
            }
        }
    }
    
    yield {
        type: 'graph',
        data: { nodes, edges, activeNodes: [], visitedNodes: sortedOrder, pathNodes: [], activeEdges: [], distances: {}, description: `拓扑排序完成: ${sortedOrder.join(' -> ')}` }
    };
}

function* generatePrim(graph: { nodes: GraphNode[], edges: GraphEdge[] }): Generator<VisualizationState> {
    const { nodes, edges } = graph;
    const startNodeId = 'A';
    const key: Record<string, number> = {};
    const parent: Record<string, string | null> = {};
    const mstSet = new Set<string>();
    
    nodes.forEach(n => {
        key[n.id] = Infinity;
        parent[n.id] = null;
    });
    key[startNodeId] = 0;

    let pq = [...nodes.map(n => n.id)];
    const mstEdges: {source: string, target: string}[] = [];

    while (pq.length > 0) {
        pq.sort((a, b) => key[a] - key[b]);
        const u = pq.shift()!;

        if (key[u] === Infinity) break;

        mstSet.add(u);
        if (parent[u]) {
            mstEdges.push({source: parent[u]!, target: u});
        }

        yield {
            type: 'graph',
            data: { 
                nodes, edges, 
                activeNodes: [u], 
                visitedNodes: [...mstSet], 
                pathNodes: [], 
                activeEdges: [...mstEdges], 
                distances: {...key}, 
                description: `将节点 ${u} 加入 MST (Key: ${key[u]})` 
            }
        };

        const neighbors = [
            ...edges.filter(e => e.source === u).map(e => ({ id: e.target, weight: e.weight })),
            ...edges.filter(e => e.target === u).map(e => ({ id: e.source, weight: e.weight }))
        ];

        for (const vObj of neighbors) {
            const v = vObj.id;
            const weight = vObj.weight;

            if (!mstSet.has(v) && weight < key[v]) {
                parent[v] = u;
                key[v] = weight;
                yield {
                    type: 'graph',
                    data: { 
                        nodes, edges, 
                        activeNodes: [u, v], 
                        visitedNodes: [...mstSet], 
                        pathNodes: [], 
                        activeEdges: [...mstEdges, {source: u, target: v}], 
                        distances: {...key}, 
                        description: `更新节点 ${v}: 发现更短边 (${u}-${v}, 权重 ${weight})` 
                    }
                };
            }
        }
    }
    
    yield {
        type: 'graph',
        data: { 
            nodes, edges, 
            activeNodes: [], 
            visitedNodes: [...mstSet], 
            pathNodes: [], 
            activeEdges: mstEdges, 
            distances: {...key}, 
            description: 'Prim 最小生成树构建完成' 
        }
    };
}

// --- Main Step Generator ---

export const generateSteps = (algo: AlgorithmType, data?: any): VisualizationState[] => {
    const arr = data || Array.from({length: 20}, () => Math.floor(Math.random() * 90) + 10);
    const graph = getDefaultGraph();
    
    let generator;
    
    switch (algo) {
        case AlgorithmType.BubbleSort: generator = generateBubbleSort(arr); break;
        case AlgorithmType.SelectionSort: generator = generateSelectionSort(arr); break;
        case AlgorithmType.InsertionSort: generator = generateInsertionSort(arr); break;
        case AlgorithmType.QuickSort: generator = generateQuickSort(arr); break;
        case AlgorithmType.MergeSort: generator = generateMergeSort(arr); break;
        
        case AlgorithmType.BinarySearch: generator = generateBinarySearch(arr); break;
        case AlgorithmType.LinearSearch: generator = generateLinearSearch(arr); break;
        
        case AlgorithmType.BFS: generator = generateBFS(graph); break;
        case AlgorithmType.DFS: generator = generateDFS(graph); break;
        case AlgorithmType.Dijkstra: generator = generateDijkstra(graph); break;
        case AlgorithmType.TopologicalSort: generator = generateTopologicalSort(graph); break;
        case AlgorithmType.Prim: generator = generatePrim(graph); break;
        
        default: generator = generateBubbleSort(arr);
    }

    return Array.from(generator);
};