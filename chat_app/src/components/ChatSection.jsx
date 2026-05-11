import React, { useState } from 'react'
import Header from '../Header'
import Messages from './Messages'
import Input from './Input'

function ChatSection({ activeChatId, chats, addMessage }) {
  const [loading, setLoading] = useState(false)

  const activeChat = chats.find(item => item.id === activeChatId)

  if (!activeChat) return <div>Select a chat</div>

  return (
    <div className='h-screen flex flex-col bg-white/5 backdrop-blur-md border-x border-white/10'>
      <Header activeChat={activeChat} />  

     
      <Messages messages={activeChat.messages} loading={loading} />

      <Input activeChatId={activeChatId} addMessage={addMessage} setLoading={setLoading} />
    </div>
  )
}

export default ChatSection