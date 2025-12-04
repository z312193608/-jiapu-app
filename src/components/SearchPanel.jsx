import React, { useState, useMemo } from 'react'
import './SearchPanel.css'

const SearchPanel = ({ nodes, edges, onResultClick }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  // 构建父子关系映射
  const parentMap = useMemo(() => {
    const map = new Map()
    edges.forEach(edge => {
      map.set(edge.target, edge.source)
    })
    return map
  }, [edges])

  // 根据节点ID找到父亲信息
  const getParentInfo = (nodeId) => {
    const parentId = parentMap.get(nodeId)
    if (!parentId) return null
    
    const parentNode = nodes.find(n => n.id === parentId)
    return parentNode ? parentNode.data.name : null
  }

  // 搜索匹配的节点
  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return []
    
    const term = searchTerm.trim().toLowerCase()
    const matches = nodes.filter(node => 
      node.data.name && node.data.name.toLowerCase().includes(term)
    )

    return matches.map(node => ({
      id: node.id,
      name: node.data.name,
      generation: node.data.generation,
      title: node.data.title,
      parentName: getParentInfo(node.id),
      position: node.position
    }))
  }, [searchTerm, nodes, parentMap])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    if (e.target.value.trim()) {
      setIsExpanded(true)
    }
  }

  const handleResultClick = (result) => {
    onResultClick(result)
    // 点击后临时最小化搜索框，保留搜索内容
    setTimeout(() => {
      setIsMinimized(true)
    }, 300)
  }
  
  const toggleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  const clearSearch = () => {
    setSearchTerm('')
    setIsExpanded(false)
    setIsMinimized(false)
  }

  // 如果最小化，只显示一个小按钮
  if (isMinimized) {
    return (
      <div className="search-panel-minimized" onClick={toggleMinimize}>
        <div className="minimize-button">
          🔍 {searchResults.length}
        </div>
      </div>
    )
  }

  return (
    <div className={`search-panel ${isExpanded ? 'expanded' : ''}`}>
      <div className="search-header">
        <div className="search-title">🔍 查找族人</div>
        {searchResults.length > 0 && (
          <button className="minimize-toggle" onClick={toggleMinimize} title="临时隐藏">
            ▼
          </button>
        )}
      </div>
      
      <div className="search-input-container">
        <input
          type="text"
          className="search-input"
          placeholder="输入姓名搜索..."
          value={searchTerm}
          onChange={handleSearch}
        />
        {searchTerm && (
          <button className="clear-button" onClick={clearSearch}>
            ✕
          </button>
        )}
      </div>

      {searchResults.length > 0 && (
        <div className="search-results">
          <div className="results-header">
            找到 {searchResults.length} 个结果
          </div>
          <div className="results-list">
            {searchResults.map((result, index) => (
              <div
                key={`${result.id}-${index}`}
                className="result-item"
                onClick={() => handleResultClick(result)}
              >
                <div className="result-main">
                  <span className="result-generation">{result.title}</span>
                  <span className="result-name">{result.name}</span>
                </div>
                {result.parentName && (
                  <div className="result-parent">
                    父：{result.parentName}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {searchTerm && searchResults.length === 0 && (
        <div className="no-results">
          未找到匹配的族人
        </div>
      )}
    </div>
  )
}

export default SearchPanel

