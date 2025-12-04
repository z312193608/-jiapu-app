import React, { useState } from 'react'
import { ReactFlowProvider } from 'reactflow'
import FamilyTree from './components/FamilyTree'
import Header from './components/Header'
import { familyData } from './data/familyData'
import './App.css'

function App() {
  const [selectedNode, setSelectedNode] = useState(null)

  return (
    <div className="app">
      <Header />
      <ReactFlowProvider>
        <FamilyTree 
          data={familyData} 
          selectedNode={selectedNode}
          onNodeSelect={setSelectedNode}
        />
      </ReactFlowProvider>
    </div>
  )
}

export default App

