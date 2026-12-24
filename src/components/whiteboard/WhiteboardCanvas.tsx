import React, { useRef, useState } from 'react';
import {
  Circle,
  Eraser,
  GitCommitHorizontal,
  Hand,
  MousePointer2,
  Pen,
  Plus,
  Minus,
  Square,
  Trash2,
  Type,
} from 'lucide-react';
import type { Point, ToolType, WhiteboardElement } from '../../types';

interface WhiteboardCanvasProps {
  elements: WhiteboardElement[];
  onChangeElements: (next: WhiteboardElement[], recordHistory?: boolean) => void;
  highlightedIds: string[];
  zoom: number;
  pan: Point;
  onPanChange: (next: Point) => void;
  showGrid: boolean;
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

const PALETTE_COLORS = ['#FFFFFF', '#EEEDE6', '#526C60', '#C6A77B', '#202C2A'];

export function WhiteboardCanvas({
  elements,
  onChangeElements,
  highlightedIds,
  zoom,
  pan,
  onPanChange,
  showGrid,
  activeTool,
  onToolChange,
}: WhiteboardCanvasProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<Point>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState<Point>({ x: 0, y: 0 });
  const [drawingPath, setDrawingPath] = useState<Point[] | null>(null);
  const [connectorStartId, setConnectorStartId] = useState<string | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');

  const getCanvasPoint = (e: React.PointerEvent<SVGSVGElement>): Point => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: (e.clientX - rect.left - pan.x) / zoom,
      y: (e.clientY - rect.top - pan.y) / zoom,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (activeTool === 'pan') {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      return;
    }

    const pt = getCanvasPoint(e);

    if (activeTool === 'pen') {
      setDrawingPath([pt]);
      return;
    }

    if (activeTool === 'rect' || activeTool === 'circle' || activeTool === 'text') {
      const id = `el-${Date.now().toString(36)}`;
      const newEl: WhiteboardElement = {
        id,
        type: activeTool === 'text' ? 'text' : activeTool,
        x: pt.x - 60,
        y: pt.y - 25,
        width: activeTool === 'circle' ? 90 : 130,
        height: activeTool === 'circle' ? 90 : activeTool === 'text' ? 40 : 56,
        text: activeTool === 'text' ? 'Double-click to edit' : activeTool === 'rect' ? 'Node' : '',
        fill: activeTool === 'text' ? 'transparent' : '#FFFFFF',
        stroke: '#526C60',
        textColor: '#202C2A',
      };
      onChangeElements([...elements, newEl], true);
      setSelectedId(id);
      onToolChange('select');
      return;
    }

    // Clicking empty canvas deselects
    if (e.target === svgRef.current) {
      setSelectedId(null);
      setConnectorStartId(null);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (isPanning) {
      onPanChange({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
      return;
    }

    const pt = getCanvasPoint(e);

    if (drawingPath) {
      setDrawingPath((prev) => (prev ? [...prev, pt] : null));
      return;
    }

    if (draggingId) {
      const next = elements.map((el) =>
        el.id === draggingId ? { ...el, x: pt.x - dragOffset.x, y: pt.y - dragOffset.y } : el
      );
      onChangeElements(next, false);
    }
  };

  const handlePointerUp = () => {
    if (isPanning) setIsPanning(false);

    if (drawingPath && drawingPath.length > 1) {
      const id = `path-${Date.now().toString(36)}`;
      const newPath: WhiteboardElement = {
        id,
        type: 'path',
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        points: drawingPath,
        stroke: '#526C60',
      };
      onChangeElements([...elements, newPath], true);
    }
    setDrawingPath(null);

    if (draggingId) {
      onChangeElements(elements, true);
      setDraggingId(null);
    }
  };

  const handleElementPointerDown = (e: React.PointerEvent, el: WhiteboardElement) => {
    e.stopPropagation();

    if (activeTool === 'eraser') {
      onChangeElements(
        elements.filter((item) => item.id !== el.id && item.fromId !== el.id && item.toId !== el.id),
        true
      );
      if (selectedId === el.id) setSelectedId(null);
      return;
    }

    if (activeTool === 'connector' && el.type !== 'connector' && el.type !== 'path') {
      if (!connectorStartId) {
        setConnectorStartId(el.id);
      } else if (connectorStartId !== el.id) {
        const conn: WhiteboardElement = {
          id: `conn-${Date.now().toString(36)}`,
          type: 'connector',
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          fromId: connectorStartId,
          toId: el.id,
          stroke: '#819687',
        };
        onChangeElements([...elements, conn], true);
        setConnectorStartId(null);
        onToolChange('select');
      }
      return;
    }

    if (activeTool === 'select') {
      setSelectedId(el.id);
      if (el.type !== 'connector' && el.type !== 'path') {
        const pt = getCanvasPoint(e as unknown as React.PointerEvent<SVGSVGElement>);
        setDraggingId(el.id);
        setDragOffset({ x: pt.x - el.x, y: pt.y - el.y });
      }
    }
  };

  const selectedElement = elements.find((e) => e.id === selectedId);

  const tools: { id: ToolType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'select', label: 'Select & Move (V)', icon: MousePointer2 },
    { id: 'pan', label: 'Hand / Pan (H)', icon: Hand },
    { id: 'text', label: 'Add Text (T)', icon: Type },
    { id: 'rect', label: 'Rectangle (R)', icon: Square },
    { id: 'circle', label: 'Circle (O)', icon: Circle },
    { id: 'connector', label: 'Connector (C)', icon: GitCommitHorizontal },
    { id: 'pen', label: 'Freehand Pen (P)', icon: Pen },
    { id: 'eraser', label: 'Eraser (E)', icon: Eraser },
  ];

  const nodes = elements.filter((e) => e.type !== 'connector' && e.type !== 'path');
  const connectors = elements.filter((e) => e.type === 'connector');
  const paths = elements.filter((e) => e.type === 'path');

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${showGrid ? 'whiteboard-grid' : 'bg-[var(--bg-primary)]'}`}>
      {/* Vertical Whiteboard Toolbar */}
      <div
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-1 p-1.5 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] shadow-md"
        role="toolbar"
        aria-label="Whiteboard tools"
      >
        {tools.map((tool) => {
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => onToolChange(tool.id)}
              title={tool.label}
              aria-label={tool.label}
              className={`p-2 rounded-xl transition-colors ${
                active
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
              }`}
            >
              <tool.icon className="w-4 h-4" />
            </button>
          );
        })}
      </div>

      {/* Contextual Editing Toolbar */}
      {selectedElement && selectedElement.type !== 'connector' && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] shadow-md">
          {PALETTE_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => {
                onChangeElements(
                  elements.map((el) => (el.id === selectedElement.id ? { ...el, fill: color } : el)),
                  true
                );
              }}
              className="w-5 h-5 rounded-full border border-[var(--border-color)]"
              style={{ backgroundColor: color }}
              title={`Fill ${color}`}
              aria-label={`Set fill color ${color}`}
            />
          ))}
          <div className="w-px h-4 bg-[var(--border-color)] mx-1" />
          <button
            onClick={() =>
              onChangeElements(
                elements.map((el) =>
                  el.id === selectedElement.id
                    ? { ...el, width: Math.max(60, el.width - 15), height: Math.max(36, el.height - 8) }
                    : el
                ),
                true
              )
            }
            className="p-1 rounded hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
            title="Shrink"
            aria-label="Shrink element"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() =>
              onChangeElements(
                elements.map((el) =>
                  el.id === selectedElement.id
                    ? { ...el, width: el.width + 15, height: el.height + 8 }
                    : el
                ),
                true
              )
            }
            className="p-1 rounded hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
            title="Enlarge"
            aria-label="Enlarge element"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <div className="w-px h-4 bg-[var(--border-color)] mx-1" />
          <button
            onClick={() => {
              onChangeElements(
                elements.filter(
                  (el) =>
                    el.id !== selectedElement.id &&
                    el.fromId !== selectedElement.id &&
                    el.toId !== selectedElement.id
                ),
                true
              );
              setSelectedId(null);
            }}
            className="p-1 rounded hover:bg-[var(--error)]/10 text-[var(--error)]"
            title="Delete element"
            aria-label="Delete selected element"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Empty state hint */}
      {elements.length === 0 && (
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center px-6">
          <p className="font-display text-lg font-medium text-[var(--text-primary)]">
            Your canvas is ready
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)] max-w-sm">
            Ask the AI assistant a question to generate a synchronized diagram, or use the toolbar on the left to draw.
          </p>
        </div>
      )}

      {/* Interactive SVG Canvas */}
      <svg
        ref={svgRef}
        className={`w-full h-full touch-none ${
          activeTool === 'pan' ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <defs>
          <marker id="wb-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#819687" />
          </marker>
        </defs>

        <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
          {/* Connectors */}
          {connectors.map((conn) => {
            const from = nodes.find((n) => n.id === conn.fromId);
            const to = nodes.find((n) => n.id === conn.toId);
            if (!from || !to) return null;
            const x1 = from.x + from.width;
            const y1 = from.y + from.height / 2;
            const x2 = to.x;
            const y2 = to.y + to.height / 2;
            return (
              <line
                key={conn.id}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={conn.stroke || '#819687'}
                strokeWidth={selectedId === conn.id ? 3 : 2}
                markerEnd="url(#wb-arrow)"
                onPointerDown={(e) => handleElementPointerDown(e, conn)}
              />
            );
          })}

          {/* Freehand paths */}
          {paths.map((p) => {
            if (!p.points || p.points.length < 2) return null;
            const d = p.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
            return (
              <path
                key={p.id}
                d={d}
                fill="none"
                stroke={p.stroke || '#526C60'}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                onPointerDown={(e) => handleElementPointerDown(e, p)}
              />
            );
          })}

          {/* Active drawing path */}
          {drawingPath && drawingPath.length > 1 && (
            <path
              d={drawingPath.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ')}
              fill="none"
              stroke="#526C60"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Nodes, Rects, Circles, Text, Equations */}
          {nodes.map((el) => {
            const isSelected = selectedId === el.id || connectorStartId === el.id;
            const isHighlighted = highlightedIds.includes(el.id);
            const strokeColor = isHighlighted
              ? '#C6A77B'
              : isSelected
              ? '#526C60'
              : el.stroke || '#526C60';

            return (
              <g
                key={el.id}
                onPointerDown={(e) => handleElementPointerDown(e, el)}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setEditingTextId(el.id);
                  setEditingValue(el.text || '');
                }}
                className="cursor-move"
              >
                {el.type === 'circle' ? (
                  <ellipse
                    cx={el.x + el.width / 2}
                    cy={el.y + el.height / 2}
                    rx={el.width / 2}
                    ry={el.height / 2}
                    fill={el.fill || '#FFFFFF'}
                    stroke={strokeColor}
                    strokeWidth={isHighlighted || isSelected ? 2.5 : 1.5}
                  />
                ) : el.type === 'text' ? (
                  <rect
                    x={el.x}
                    y={el.y}
                    width={el.width}
                    height={el.height}
                    rx="6"
                    fill="transparent"
                    stroke={isSelected ? '#526C60' : 'transparent'}
                    strokeDasharray="4 3"
                  />
                ) : (
                  <rect
                    x={el.x}
                    y={el.y}
                    width={el.width}
                    height={el.height}
                    rx="10"
                    fill={el.fill || '#FFFFFF'}
                    stroke={strokeColor}
                    strokeWidth={isHighlighted || isSelected ? 2.5 : 1.5}
                  />
                )}

                {editingTextId === el.id ? (
                  <foreignObject x={el.x + 6} y={el.y + 6} width={el.width - 12} height={el.height - 12}>
                    <input
                      type="text"
                      value={editingValue}
                      onChange={(e) => setEditingValue(e.target.value)}
                      onBlur={() => {
                        onChangeElements(
                          elements.map((item) =>
                            item.id === el.id ? { ...item, text: editingValue } : item
                          ),
                          true
                        );
                        setEditingTextId(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          onChangeElements(
                            elements.map((item) =>
                              item.id === el.id ? { ...item, text: editingValue } : item
                            ),
                            true
                          );
                          setEditingTextId(null);
                        }
                      }}
                      autoFocus
                      className="w-full h-full bg-white text-xs text-center text-[#202C2A] border border-[#526C60] rounded px-1 outline-none"
                    />
                  </foreignObject>
                ) : (
                  <>
                    <text
                      x={el.x + el.width / 2}
                      y={el.y + (el.sublabel ? 24 : el.height / 2 + 4)}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="600"
                      fill={el.fill === '#202C2A' || el.fill === '#526C60' ? '#FFFFFF' : '#202C2A'}
                    >
                      {el.text}
                    </text>
                    {el.sublabel && (
                      <text
                        x={el.x + el.width / 2}
                        y={el.y + 42}
                        textAnchor="middle"
                        fontSize="10.5"
                        fill={el.fill === '#202C2A' || el.fill === '#526C60' ? '#E4E3DB' : '#777C75'}
                      >
                        {el.sublabel}
                      </text>
                    )}
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
