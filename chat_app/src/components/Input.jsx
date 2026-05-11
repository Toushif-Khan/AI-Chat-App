import { Send } from 'lucide-react'
import React, { useState } from 'react'
import getBotReply from '../API/ChatApi'

function Input({ activeChatId, addMessage, setLoading }) {
  const [type, setType] = useState("")

  const handleClick = async () => {
    if (!type.trim()) return

    const msg = {
      id: Date.now(),
      text: type,
      sender: "me",
      time: new Date().toLocaleTimeString(),
    }

    addMessage(activeChatId, msg)
    setType("")
    setLoading(true)

    const reply = await getBotReply(type)

    addMessage(activeChatId, {
      id: Date.now() + 1,
      text: reply,
      sender: "bot",
      time: new Date().toLocaleTimeString(),
    })
    setLoading(false)
  }

  return (
    <div className='border-2 flex'>
      <textarea
        className='w-full'
        placeholder='Enter Message'
        value={type}
        onChange={(e) => setType(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleClick() } }}
      />
      <button className='pr-3' onClick={handleClick}><Send size={40} /></button>
    </div>
  )
}

export default Input