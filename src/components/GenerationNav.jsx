import React from 'react'
import './GenerationNav.css'

const GenerationNav = ({ generations, onGenerationClick, currentGeneration }) => {
  return (
    <div className="generation-nav">
      <div className="nav-title">世代导航</div>
      <div className="nav-buttons">
        {generations.map((gen) => (
          <button
            key={gen}
            className={`nav-button ${currentGeneration === gen ? 'active' : ''}`}
            onClick={() => onGenerationClick(gen)}
          >
            <span className="gen-number">{gen}</span>
            <span className="gen-label">世</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default GenerationNav

