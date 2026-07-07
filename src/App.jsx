import { useEffect, useState } from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [systemMessage, setSystemMessage] = useState('');

  
  async function handleInput() {
    try {
      if (userInput === '') {
        return setSystemMessage("You need to type something");
      }

      const userMessage = { role: 'user', 'content': userInput };
      setMessages(prev => [...prev, userMessage]);
      setUserInput('');
      setIsLoading(true);
        
      const response = await axios.post('https://api.anthropic.com/v1/messages', {
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: 'You are DevHelper, an expert coding assistant...',
        messages: messages
      });

      const aiReply = response.data.content[0].text;
      setMessages(prev => [...prev, { role: 'assistant', content: aiReply }]);
      setIsLoading(false);


    } catch (err) {
      setErrorMessage("Something went wrong, try again");
      console.error(err);
    }
  }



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
      {/* Input area - stays at bottom */}
      <div className="bg-white border-t border-gray-200 p-4 flex gap-3 w-full">
        <textarea
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Paste your code or describe your problem..."
          className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400 transition-colors resize-none text-gray-800 text-sm"
          rows={3}
        />
        <button
          onClick={handleInput}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors self-end"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default App
