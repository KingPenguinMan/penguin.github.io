'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Maximize2, Minus, Network, Plus, RotateCcw } from 'lucide-react';
import type { RealGraphEdge, RealGraphNode } from '@/lib/posts';

interface KnowledgeGraphProps {
  initialNodes: RealGraphNode[];
  edges: RealGraphEdge[];
  activeNodeId: string | null;
  onSelectNode: (id: string | null) => void;
}

const GROUP_COLOR: Record<RealGraphNode['group'], { fill: string; stroke: string; label: string }> = {
  core: { fill: '#00F0FF', stroke: '#38BDF8', label: '技术教程' },
  network: { fill: '#38BDF8', stroke: '#0284C7', label: '排障 / 安全 / Linux' },
  concept: { fill: '#10B981', stroke: '#059669', label: '分类枢纽 / Python' },
  thought: { fill: '#A855F7', stroke: '#7C3AED', label: '杂谈 / 随笔' },
};

export function KnowledgeGraph({
  initialNodes,
  edges,
  activeNodeId,
  onSelectNode,
}: KnowledgeGraphProps) {
  const router = useRouter();
  const svgRef = useRef<SVGSVGElement>(null);

  const [nodes, setNodes] = useState<RealGraphNode[]>(() =>
    initialNodes.map((n) => ({ ...n }))
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panOrigin = useRef({ x: 0, y: 0 });

  const focusId = hoveredId || activeNodeId;

  const connectedSet = useMemo(() => {
    const set = new Set<string>();
    if (!focusId) return set;
    set.add(focusId);
    for (const edge of edges) {
      if (edge.source === focusId) set.add(edge.target);
      if (edge.target === focusId) set.add(edge.source);
    }
    return set;
  }, [focusId, edges]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, RealGraphNode>();
    for (const n of nodes) map.set(n.id, n);
    return map;
  }, [nodes]);

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const vbWidth = 520 / zoom;
    const vbHeight = 460 / zoom;
    const vbX = 260 - vbWidth / 2 - pan.x;
    const vbY = 230 - vbHeight / 2 - pan.y;
    const x = vbX + ((clientX - rect.left) / rect.width) * vbWidth;
    const y = vbY + ((clientY - rect.top) / rect.height) * vbHeight;
    return { x, y };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingId) {
      const pt = toSvgCoords(e.clientX, e.clientY);
      setNodes((prev) =>
        prev.map((n) =>
          n.id === draggingId
            ? {
                ...n,
                x: Math.max(36, Math.min(484, pt.x)),
                y: Math.max(36, Math.min(424, pt.y)),
              }
            : n
        )
      );
    } else if (isPanning) {
      const dx = (e.clientX - panOrigin.current.x) / zoom;
      const dy = (e.clientY - panOrigin.current.y) / zoom;
      panOrigin.current = { x: e.clientX, y: e.clientY };
      setPan((p) => ({
        x: Math.max(-140, Math.min(140, p.x + dx)),
        y: Math.max(-140, Math.min(140, p.y + dy)),
      }));
    }
  };

  const handlePointerUp = () => {
    setDraggingId(null);
    setIsPanning(false);
  };

  const resetGraph = () => {
    setNodes(initialNodes.map((n) => ({ ...n })));
    setZoom(1);
    setPan({ x: 0, y: 0 });
    onSelectNode(null);
  };

  const vbWidth = 520 / zoom;
  const vbHeight = 460 / zoom;
  const vbX = 260 - vbWidth / 2 - pan.x;
  const vbY = 230 - vbHeight / 2 - pan.y;

  const focusedNode = focusId ? nodeMap.get(focusId) : null;

  return (
    <div className="garden-card rounded-2xl p-4 flex flex-col h-full min-h-[480px]">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-2 min-w-0">
          <Network className="h-4 w-4 text-cyber-cyan shrink-0" />
          <div className="min-w-0">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink truncate">
              INTERACTIVE KNOWLEDGE GRAPH
            </h2>
            <p className="text-[11px] text-muted">真实文章知识星图 · 拖拽节点 / 悬停聚焦 / 双击阅读</p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.18).toFixed(2))))}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--card-border)] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
            aria-label="放大图谱"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.72, Number((z - 0.18).toFixed(2))))}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--card-border)] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
            aria-label="缩小图谱"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetGraph}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--card-border)] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
            aria-label="重置图谱"
            title="重置布局与缩放"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 mt-3 rounded-xl border border-[var(--card-border)] bg-[rgba(5,10,18,0.45)] dark:bg-[rgba(4,8,15,0.65)] overflow-hidden select-none">
        <svg
          ref={svgRef}
          viewBox={`${vbX} ${vbY} ${vbWidth} ${vbHeight}`}
          className="h-full w-full min-h-[380px] cursor-grab active:cursor-grabbing touch-none"
          onPointerDown={(e) => {
            if (e.target === svgRef.current) {
              setIsPanning(true);
              panOrigin.current = { x: e.clientX, y: e.clientY };
            }
          }}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onWheel={(e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.1 : -0.1;
            setZoom((z) => Math.max(0.72, Math.min(1.85, Number((z + delta).toFixed(2)))));
          }}
        >
          <defs>
            <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="graphHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.12" />
              <stop offset="65%" stopColor="#A855F7" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="260" cy="230" r="185" fill="url(#graphHalo)" />
          <circle cx="260" cy="230" r="115" fill="none" stroke="rgba(56,189,248,0.11)" strokeDasharray="4 6" />
          <circle cx="260" cy="230" r="185" fill="none" stroke="rgba(168,85,247,0.09)" strokeDasharray="3 8" />

          {edges.map((edge, idx) => {
            const s = nodeMap.get(edge.source);
            const t = nodeMap.get(edge.target);
            if (!s || !t) return null;
            const isHighlighted =
              focusId && (edge.source === focusId || edge.target === focusId);
            const isDimmed = Boolean(focusId && !isHighlighted);
            return (
              <line
                key={idx}
                x1={s.x}
                y1={s.y}
                x2={t.x}
                y2={t.y}
                stroke={isHighlighted ? '#00F0FF' : '#A855F7'}
                strokeWidth={isHighlighted ? 2 : 1.1}
                strokeOpacity={isDimmed ? 0.12 : isHighlighted ? 0.88 : 0.36}
                className="transition-opacity duration-200"
              />
            );
          })}

          {nodes.map((node) => {
            const palette = GROUP_COLOR[node.group];
            const isFocused = focusId === node.id;
            const isNeighbor = connectedSet.has(node.id);
            const isDimmed = Boolean(focusId && !isNeighbor);

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                className="cursor-pointer"
                style={{ opacity: isDimmed ? 0.25 : 1, transition: 'opacity 200ms ease' }}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  (e.currentTarget as SVGGElement).setPointerCapture?.(e.pointerId);
                  setDraggingId(node.id);
                  onSelectNode(node.id);
                }}
                onPointerEnter={() => setHoveredId(node.id)}
                onPointerLeave={() => setHoveredId(null)}
                onDoubleClick={() => {
                  if (node.slug) router.push(`/notes/${node.slug}`);
                }}
              >
                {isFocused && (
                  <circle
                    r={node.radius + 7}
                    fill="none"
                    stroke={palette.fill}
                    strokeWidth="1.5"
                    strokeOpacity="0.65"
                  />
                )}
                <circle
                  r={node.radius}
                  fill={palette.fill}
                  fillOpacity={isFocused ? 1 : 0.85}
                  stroke="#090D12"
                  strokeWidth="1.5"
                  filter="url(#nodeGlow)"
                />
                <text
                  y={node.radius + 13}
                  textAnchor="middle"
                  fill={isFocused ? '#00F0FF' : '#E2E8F0'}
                  fontSize={isFocused ? 11 : 9.5}
                  fontWeight={isFocused ? 600 : 400}
                  style={{
                    fontFamily: 'var(--font-jetbrains-mono), monospace',
                    textShadow: '0 1px 4px rgba(0,0,0,0.9)',
                    pointerEvents: 'none',
                  }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <div className="pointer-events-auto rounded-lg border border-[var(--card-border)] bg-[#090D12]/80 backdrop-blur-md px-2.5 py-1.5 font-mono text-[10px] text-slate-200 flex items-center gap-2">
            <Maximize2 className="h-3 w-3 text-cyber-cyan" />
            {focusedNode ? (
              <span>
                <strong className="text-[#00F0FF]">{focusedNode.label}</strong>
                <span className="text-slate-400 ml-1.5">
                  · {connectedSet.size - 1} 条关联
                  {focusedNode.slug ? '（双击阅读）' : ''}
                </span>
              </span>
            ) : (
              <span className="text-slate-400">
                {nodes.length} NODES · {edges.length} LINKS · 滚轮缩放
              </span>
            )}
          </div>
          <span className="rounded-lg border border-[var(--card-border)] bg-[#090D12]/80 px-2 py-1 font-mono text-[10px] text-slate-300">
            {Math.round(zoom * 100)}%
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-muted">
        {Object.entries(GROUP_COLOR).map(([k, v]) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: v.fill }} />
            {v.label}
          </span>
        ))}
      </div>
    </div>
  );
}
