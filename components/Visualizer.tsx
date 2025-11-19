import React, { useEffect, useRef } from 'react';
import { VisualizationState, GraphNode, GraphEdge, AlgorithmType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface VisualizerProps {
  state: VisualizationState | null;
  algoType: AlgorithmType;
  speed: number;
}

const Visualizer: React.FC<VisualizerProps> = ({ state, algoType, speed }) => {
  
  if (!state) return <div className="h-full flex items-center justify-center text-slate-400">准备就绪</div>;

  // Calculate dynamic transition duration based on speed
  // Ensure it's slightly faster than the step interval to avoid overlap
  // But cap it at a reasonable max (e.g., 300ms) and min (e.g., 50ms)
  const transitionDuration = Math.min(Math.max(speed * 0.8, 50), 400);
  const transitionStyle = { transitionDuration: `${transitionDuration}ms` };

  // --- Sorting Visualizer ---
  if (state.type === 'sorting' || state.type === 'searching') {
    const { array, activeIndices, sortedIndices, pivotIndex } = state.data;
    const maxVal = Math.max(...array, 100); // Prevent div/0

    return (
      <div className="w-full h-full flex items-end justify-center gap-1 px-4 py-8">
        {array.map((value, idx) => {
          // Default color for inactive/unsorted elements (Gray instead of broken primary color)
          let colorClass = 'bg-slate-300 dark:bg-slate-700'; 
          
          if (sortedIndices.includes(idx)) colorClass = 'bg-emerald-500 dark:bg-emerald-600';
          if (activeIndices.includes(idx)) colorClass = 'bg-amber-500 dark:bg-amber-500';
          if (pivotIndex === idx) colorClass = 'bg-purple-500 dark:bg-purple-500';
          
          // Special case for search target found
          if (algoType === AlgorithmType.BinarySearch && activeIndices.includes(idx) && sortedIndices.includes(idx)) {
              colorClass = 'bg-green-500 animate-bounce';
          }

          return (
            <div 
              key={idx}
              className={`relative flex-1 rounded-t-md transition-all ease-out ${colorClass}`}
              style={{ 
                height: `${(value / maxVal) * 100}%`,
                ...transitionStyle
              }}
            >
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 dark:text-slate-400 font-mono opacity-0 md:opacity-100">
                {value}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // --- Graph Visualizer ---
  if (state.type === 'graph') {
    const { nodes, edges, activeNodes, visitedNodes, pathNodes, activeEdges, distances } = state.data;
    
    return (
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center bg-slate-50 dark:bg-slate-900">
         <svg className="w-full h-full max-w-3xl max-h-[600px] pointer-events-none" viewBox="0 0 600 400">
            
            {/* Edges */}
            {edges.map((edge, i) => {
                const start = nodes.find(n => n.id === edge.source)!;
                const end = nodes.find(n => n.id === edge.target)!;
                
                const isActive = activeEdges.some(e => 
                    (e.source === edge.source && e.target === edge.target) || 
                    (e.source === edge.target && e.target === edge.source)
                );

                return (
                    <g key={`edge-${i}`}>
                        <line 
                            x1={start.x} y1={start.y} x2={end.x} y2={end.y}
                            className={`stroke-2 transition-all ease-out ${isActive ? 'stroke-amber-500 stroke-[4px]' : 'stroke-slate-300 dark:stroke-slate-700'}`}
                            style={transitionStyle}
                        />
                        {/* Weight Label */}
                        <text 
                            x={(start.x + end.x)/2} y={(start.y + end.y)/2 - 5} 
                            textAnchor="middle"
                            className="fill-slate-500 dark:fill-slate-400 text-xs font-mono bg-white"
                        >
                            {edge.weight}
                        </text>
                    </g>
                );
            })}

            {/* Nodes */}
            {nodes.map((node) => {
                let fill = 'fill-white dark:fill-slate-800';
                let stroke = 'stroke-slate-400 dark:stroke-slate-600';
                
                if (visitedNodes.includes(node.id)) {
                    fill = 'fill-primary-100 dark:fill-primary-700';
                    stroke = 'stroke-primary-500';
                }
                if (pathNodes.includes(node.id)) {
                    stroke = 'stroke-emerald-500 stroke-[3px]';
                    fill = 'fill-emerald-100 dark:fill-emerald-900';
                }
                if (activeNodes.includes(node.id)) {
                    fill = 'fill-amber-100 dark:fill-amber-900';
                    stroke = 'stroke-amber-500 stroke-[3px]';
                }

                const distance = distances[node.id];

                return (
                    <g key={node.id} className="transition-all ease-out" style={transitionStyle}>
                        <circle 
                            cx={node.x} cy={node.y} r={24}
                            className={`${fill} ${stroke} stroke-2 transition-all ease-out`}
                            style={transitionStyle}
                        />
                        <text 
                            x={node.x} y={node.y} dy=".3em" textAnchor="middle"
                            className="font-bold text-sm fill-slate-700 dark:fill-slate-200 pointer-events-none select-none"
                        >
                            {node.label}
                        </text>
                        {/* Distance Label for Dijkstra */}
                        {distance !== undefined && distance !== Infinity && (
                            <text 
                                x={node.x} y={node.y + 38} textAnchor="middle"
                                className="text-xs fill-slate-500 dark:fill-slate-400 font-mono"
                            >
                                d: {distance}
                            </text>
                        )}
                    </g>
                );
            })}

         </svg>
      </div>
    );
  }

  return null;
};

export default Visualizer;