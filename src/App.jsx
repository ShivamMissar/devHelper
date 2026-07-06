import { useState } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState([]); 
  const[userInput, setUserInput] = useState(''); 
  const[isLoading, setIsLoading] = useState(false); 

  return (
  <div className="h-screen flex flex-col bg-gray-50">
    
    {/* Header */}
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <h1 className="text-xl font-bold text-gray-800">DevHelper</h1>
      <p className="text-sm text-gray-400">AI coding assistant</p>
    </div>

    {/* Chat window - takes remaining space */}
    <div className="flex-1 overflow-y-auto p-6">
      {/* messages go here */}
    </div>

    {/* Input area - stays at bottom */}
    <div className="bg-white border-t border-gray-200 p-4">
      {/* input goes here */}
    </div>
<div className="bg-red-500 text-white p-4">
  Tailwind test
</div>
  </div>
)
}

export default App
