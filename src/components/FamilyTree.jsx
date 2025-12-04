import React, { useCallback, useMemo, useState } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from 'reactflow'
import 'reactflow/dist/style.css'
import CustomNode from './CustomNode'
import GenerationNav from './GenerationNav'
import SearchPanel from './SearchPanel'
import PersonDetail from './PersonDetail'
import './FamilyTree.css'

const nodeTypes = {
  custom: CustomNode,
}

// 将家谱数据转换为ReactFlow节点和边（横向布局：从左到右）
function transformDataToFlow(data) {
  const nodes = []
  const edges = []
  
  const horizontalSpacing = 300  // 世代之间的水平间距（竖屏1080×1920优化）
  const verticalSpacing = 130    // 兄弟节点之间的垂直间距（竖屏1080×1920优化）
  
  // 第一步：计算每个节点的高度（需要占据多少叶子节点的空间）
  function calculateHeight(node) {
    if (!node.children || node.children.length === 0) {
      return 1
    }
    return node.children.reduce((sum, child) => sum + calculateHeight(child), 0)
  }
  
  // 第二步：递归布局节点（横向：x是世代，y是位置）
  function layoutNode(node, parentId, level, topBound) {
    const nodeId = node.id
    const nodeHeight = calculateHeight(node)
    
    // 节点居中放置在其子树的中间位置
    // x轴：世代从左到右
    // y轴：同代人从上到下
    const x = level * horizontalSpacing
    const y = (topBound + topBound + nodeHeight - 1) * verticalSpacing / 2
    
    nodes.push({
      id: nodeId,
      type: 'custom',
      position: { x, y },
      data: {
        name: node.name,
        generation: node.generation,
        title: node.title,
        birth: node.birth,
        description: node.description,
        biography: node.biography,
        notes: node.notes,
        childrenCount: node.children?.length || 0,
      },
    })
    
    // 添加连接边
    if (parentId) {
      edges.push({
        id: `${parentId}-${nodeId}`,
        source: parentId,
        target: nodeId,
        type: 'smoothstep',
        animated: false,
        style: { 
          stroke: '#8B7355', 
          strokeWidth: 3,
        },
      })
    }
    
    // 处理子节点
    if (node.children && node.children.length > 0) {
      let currentTop = topBound
      node.children.forEach((child) => {
        const childHeight = calculateHeight(child)
        layoutNode(child, nodeId, level + 1, currentTop)
        currentTop += childHeight
      })
    }
  }
  
  layoutNode(data, null, 0, 0)
  
  return { nodes, edges }
}

function FamilyTree({ data, selectedNode, onNodeSelect }) {
  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => transformDataToFlow(data),
    [data]
  )
  
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [currentGeneration, setCurrentGeneration] = useState(1)
  const [selectedPerson, setSelectedPerson] = useState(null)
  const { setCenter } = useReactFlow()
  
  const onNodeClick = useCallback((event, node) => {
    onNodeSelect(node)
    // 打开详情页
    setSelectedPerson(node.data)
  }, [onNodeSelect])
  
  // 获取所有世代
  const generations = useMemo(() => {
    const gens = new Set()
    nodes.forEach(node => {
      if (node.data.generation) {
        gens.add(node.data.generation)
      }
    })
    return Array.from(gens).sort((a, b) => a - b)
  }, [nodes])
  
  // 点击世代导航，聚焦到该世代
  const handleGenerationClick = useCallback((generation) => {
    setCurrentGeneration(generation)
    
    // 找到该世代的所有节点
    const generationNodes = nodes.filter(node => node.data.generation === generation)
    
    if (generationNodes.length > 0) {
      // 计算该世代所有节点的中心位置
      const avgX = generationNodes.reduce((sum, node) => sum + node.position.x, 0) / generationNodes.length
      const avgY = generationNodes.reduce((sum, node) => sum + node.position.y, 0) / generationNodes.length
      
      // 聚焦到中心位置，带动画效果
      setCenter(avgX, avgY, { zoom: 0.6, duration: 800 })
    }
  }, [nodes, setCenter])
  
  // 点击搜索结果，聚焦到该节点
  const handleSearchResultClick = useCallback((result) => {
    setCurrentGeneration(result.generation)
    // 聚焦到节点位置，带动画效果，放大一些以便查看
    setCenter(result.position.x, result.position.y, { zoom: 0.8, duration: 800 })
  }, [setCenter])
  
  return (
    <div className="family-tree-container">
      <GenerationNav 
        generations={generations}
        onGenerationClick={handleGenerationClick}
        currentGeneration={currentGeneration}
      />
      <SearchPanel 
        nodes={nodes}
        edges={edges}
        onResultClick={handleSearchResultClick}
      />
      <PersonDetail 
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={true}
        fitView
        fitViewOptions={{ padding: 0.1, maxZoom: 0.35 }}
        minZoom={0.05}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.25 }}
      >
        <Background 
          color="#8B7355" 
          gap={20} 
          size={1}
          style={{ opacity: 0.2 }}
        />
        <Controls 
          className="flow-controls"
          showInteractive={false}
        />
        <MiniMap
          nodeColor={(node) => {
            return node.data.generation === 1 ? '#B8312F' : '#8B6914'
          }}
          className="flow-minimap"
          maskColor="rgba(139, 99, 20, 0.15)"
        />
      </ReactFlow>
    </div>
  )
}

export default FamilyTree

