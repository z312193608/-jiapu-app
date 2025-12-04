import React, { useState } from 'react'
import './PersonDetail.css'

const PersonDetail = ({ person, onClose }) => {
  if (!person) return null

  const [currentPage, setCurrentPage] = useState(0)
  const columnsPerPage = 6 // 每页显示6列

  // 将文本分割成每7个字一列（用于古书竖排）
  const formatVerticalText = (text) => {
    if (!text) return []
    const columns = []
    const chars = text.split('')
    
    for (let i = 0; i < chars.length; i += 7) {
      columns.push(chars.slice(i, i + 7).join(''))
    }
    
    return columns
  }

  const allColumns = person.biography ? formatVerticalText(person.biography) : []
  const totalPages = Math.ceil(allColumns.length / columnsPerPage)
  
  // 当前页显示的列
  const startIndex = currentPage * columnsPerPage
  const currentColumns = allColumns.slice(startIndex, startIndex + columnsPerPage)

  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div className="person-detail-overlay" onClick={onClose}>
      <div className="person-detail-fullscreen" onClick={(e) => e.stopPropagation()}>
        <button className="close-button-fullscreen" onClick={onClose}>✕</button>
        
        <div className="fullscreen-header">
          <div className="header-decoration-left"></div>
          <div className="header-center">
            <div className="detail-generation-badge">{person.title}</div>
            <h1 className="detail-name-large">{person.name}</h1>
            <div className="detail-subtitle">生平传记</div>
          </div>
          <div className="header-decoration-right"></div>
        </div>

        <div className="ancient-book-content">
          {allColumns.length > 0 ? (
            <>
              <div className="vertical-text-container">
                {currentColumns.map((column, index) => (
                  <div key={startIndex + index} className="text-column">
                    {column.split('').map((char, charIndex) => (
                      <span key={charIndex} className="text-char">{char}</span>
                    ))}
                  </div>
                ))}
              </div>
              
              {totalPages > 1 && (
                <div className="pagination-controls">
                  <button 
                    className="page-button"
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages - 1}
                  >
                    下一页 →
                  </button>
                  <div className="page-indicator">
                    第 {currentPage + 1} 页 / 共 {totalPages} 页
                  </div>
                  <button 
                    className="page-button" 
                    onClick={goToPrevPage}
                    disabled={currentPage === 0}
                  >
                    ← 上一页
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="no-biography">暂无生平记录</div>
          )}
        </div>

        <div className="fullscreen-footer">
          <div className="footer-info">
            {person.birth && <span>出生：{person.birth}</span>}
            {person.childrenCount > 0 && <span>子嗣：{person.childrenCount}人</span>}
          </div>
          <button className="close-button-bottom" onClick={onClose}>关闭</button>
        </div>
      </div>
    </div>
  )
}

export default PersonDetail

