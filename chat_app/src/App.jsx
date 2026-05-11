import React, { useState } from 'react'
import ChatList from './components/ChatList'
import ChatSection from './components/ChatSection'
import RightPanel from './components/RightPanel'

const defaultChats = [
  { id: 1, name: "Iron man",        imgsrc: "/images/ironman.webp",        messages: [] },
  { id: 2, name: "Thor",            imgsrc: "/images/Thor.webp",           messages: [] },
  { id: 3, name: "Hulk",            imgsrc: "/images/hulk.jpg",            messages: [] },
  { id: 4, name: "Captain America", imgsrc: "/images/captainamerica.webp", messages: [] },
  { id: 5, name: "Spider man",      imgsrc: "/images/spiderman.webp",      messages: [] },
  { id: 6, name: "Venom",           imgsrc: "/images/venom.jpg",           messages: [] },
  { id: 7, name: "Winter Soldier",  imgsrc: "/images/wintersoldier.png",   messages: [] },
  { id: 8, name: "Thanos",          imgsrc: "/images/thanos.jpg",          messages: [] },
]

function App() {
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("chats")
    return saved ? JSON.parse(saved) : defaultChats
  })

  const [activeChatId, setActiveChatId] = useState(1)

  const addMessage = (chatId, message) => {
    setChats(prev => {
      const updated = prev.map(chat =>
        chat.id === chatId ? { ...chat, messages: [...chat.messages, message] } : chat
      )
      localStorage.setItem("chats", JSON.stringify(updated)) 
      return updated
    })
  }

  return (
    <div className='grid h-screen grid-cols-[1fr_3fr_1fr] bg-[#0f172a] text-white overflow-hidden'>
      <ChatList setActiveChatId={setActiveChatId} chats={chats} />
      <ChatSection chats={chats} activeChatId={activeChatId} addMessage={addMessage} />
      <RightPanel />
    </div>
  )
}

export default App