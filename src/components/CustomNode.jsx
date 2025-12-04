import React, { memo } from 'react'
import { Handle, Position } from 'reactflow'
import './CustomNode.css'

const CustomNode = ({ data }) => {
  const { name, generation, title, birth, description, childrenCount } = data
  
  // 根据世代设置不同的样式
  const isFounder = generation === 1
  
  return (
    <div className={`custom-node ${isFounder ? 'founder' : ''}`}>
      <Handle 
        type="target" 
        position={Position.Left} 
        className="custom-handle"
      />
      
      <div className="node-header">
        <div className="generation-badge">{title}</div>
      </div>
      
      <div className="node-content">
        <div className="node-name">{name}</div>
        {birth && <div className="node-birth">{birth}</div>}
        {description && <div className="node-description">{description}</div>}
        {childrenCount > 0 && (
          <div className="node-children">
            子嗣: {childrenCount}人
          </div>
        )}
      </div>
      
      <div className="node-decoration"></div>
      
      <Handle 
        type="source" 
        position={Position.Right} 
        className="custom-handle"
      />
    </div>
  )
}

export default memo(CustomNode)

