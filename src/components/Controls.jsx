import React from 'react'
import './Controls.css'

function Controls() {
  return (
    <div className="controls">
      <div className="control-panel">
        <div className="control-item">
          <span className="control-icon">🔍</span>
          <span className="control-text">滚轮缩放</span>
        </div>
        <div className="control-item">
          <span className="control-icon">✋</span>
          <span className="control-text">拖拽移动</span>
        </div>
        <div className="control-item">
          <span className="control-icon">👆</span>
          <span className="control-text">点击查看详情</span>
        </div>
      </div>
      <div className="legend">
        <div className="legend-title">世代图例</div>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{background: 'linear-gradient(135deg, #B8312F, #8B1A1A)'}}></div>
            <span>一世祖</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{background: 'linear-gradient(135deg, #8B6914, #6B5410)'}}></div>
            <span>后世子孙</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Controls

